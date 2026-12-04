#!/data/data/com.termux/files/usr/bin/bash
# ALNStudios pack script: creates MCPEDL/Addons/ALNDoubleJump from the payload stored at the end of this file.
#   bash ALNDoubleJump_1.0.0_4mifsd.sh          create the project here (Termux), build worlds, commit and push
#   bash ALNDoubleJump_1.0.0_4mifsd.sh stage    copy this file to MCPEDL/incoming/ and push, then run the GitHub workflow
#                            "Create Project from Base64" with payload_file = ALNDoubleJump_1.0.0_4mifsd.sh
set -e
SELF="$(readlink -f -- "$0")"
SCRIPT_NAME="ALNDoubleJump_1.0.0_4mifsd.sh"
NAME="ALNDoubleJump"
DISPLAY_NAME='ALNDoubleJump'
VERSION="1.0.0"
PTYPE="addon"
REPO="https://github.com/AllensCreations/MCPE-Curseforges.git"
ACTION="${1:-create}"
case "$ACTION" in create|stage) ;; *) echo "Usage: bash $SCRIPT_NAME [create|stage]"; exit 1 ;; esac

ensure_dependencies() {
  local missing=0
  for cmd in git python3 node; do
    if ! command -v "$cmd" >/dev/null 2>&1; then
      missing=1
      break
    fi
  done

  if [ "$missing" -eq 1 ]; then
    echo "Installing required dependencies..."
    if command -v pkg >/dev/null 2>&1; then
      pkg update -y -q 2>/dev/null || true
      pkg install -y git python nodejs
    elif command -v apt-get >/dev/null 2>&1; then
      apt-get update -qq 2>/dev/null || true
      apt-get install -y git python3 nodejs npm
    fi
    echo "Dependencies installed"
  fi

  if command -v npm >/dev/null 2>&1 && ! command -v tsc >/dev/null 2>&1; then
    echo "Setting up TypeScript compiler (tsc)..."
    npm install -g typescript --silent 2>/dev/null || true
  fi
}
ensure_dependencies

cd "$HOME"
[ -d "$HOME/MCPE-Curseforges" ] || git clone "$REPO" "$HOME/MCPE-Curseforges"
cd "$HOME/MCPE-Curseforges"
git checkout -q -- Package changelog_views 2>/dev/null || true
git sparse-checkout set scripts "MCPEDL/Addons/$NAME" Mcpeworlds 2>/dev/null || true
git pull --rebase --autostash

for f in scripts/import_project_payload.py scripts/build_payload.py scripts/manifest_tools.py; do
  [ -f "$f" ] || { echo "ERROR: $f is missing in the repo."; exit 1; }
done

if git ls-tree -r --name-only HEAD | grep -q "^MCPEDL/[^/]*/$NAME/"; then
  echo "Nothing to commit: $NAME already exists in the repo."
  rm -f -- "$SELF"
  exit 0
fi

if [ "$ACTION" = "stage" ]; then
  grep -q "ALN PAYLOAD BEGIN" scripts/import_project_payload.py \
    || { echo "ERROR: the repo importer cannot read .sh files yet. Update the repo first."; exit 1; }
  mkdir -p MCPEDL/incoming
  cp -- "$SELF" "MCPEDL/incoming/$SCRIPT_NAME"
  git add -- "MCPEDL/incoming/$SCRIPT_NAME"
  git diff --cached --quiet || git commit -m "chore(incoming): stage $NAME pack script"
  git push
  echo "Staged. Now: GitHub > Actions > Create Project from Base64 > Run workflow > payload_file = $SCRIPT_NAME"
  rm -f -- "$SELF"
  exit 0
fi

mkdir -p MCPEDL/incoming
TMPB64="MCPEDL/incoming/$NAME.b64"
GO="$(mktemp)"
DONE=0
CREATED=0
DEST_REAL="MCPEDL/Addons/$NAME"
cleanup() {
  rc=$?
  rm -f -- "$TMPB64" "$GO"
  if [ "$rc" -ne 0 ] && [ "$DONE" != "1" ]; then
    git checkout -q -- . 2>/dev/null || true
    [ "$CREATED" = "1" ] && rm -rf -- "$DEST_REAL"
    echo "Failed. Nothing was pushed."
  fi
}
trap cleanup EXIT

sed -n '/^#--- ALN PAYLOAD BEGIN ---$/,/^#--- ALN PAYLOAD END ---$/p' "$SELF" | sed '1d;$d' | sed 's/^#//' | tr -d ' \r\n' > "$TMPB64"
[ -s "$TMPB64" ] || { echo "ERROR: the payload block is missing from this file."; exit 1; }

CREATED=1
python3 scripts/import_project_payload.py --mode create --payload-file "$NAME.b64" --github-output "$GO"
TYPE="$(sed -n 's/^type=//p' "$GO")"
DEST_REAL="$(sed -n 's/^dest=//p' "$GO")"

if [ "$TYPE" = "map" ]; then
  for m in Creative Survival Hardcore; do
    [ -f "Mcpeworlds/$m/level.dat" ] || { echo "ERROR: missing Mcpeworlds/$m/level.dat"; exit 1; }
  done
  python3 scripts/build_oneblock_variants_from_template.py
  python3 scripts/sync_oneblock_map_readmes.py
fi
python3 scripts/manifest_tools.py --project "$DEST_REAL" --align
python3 scripts/validate_manifest_titles.py --project "$DEST_REAL"
python3 scripts/build_listing_kits.py --project "$DEST_REAL" 2>/dev/null || true
python3 scripts/build_changelog_views.py --project "$NAME" 2>/dev/null || true

NAME="$NAME" DISPLAY_NAME="$DISPLAY_NAME" TYPE="$TYPE" python3 - <<'ALN_LOG'
import os, pathlib, subprocess
date = subprocess.check_output(["date", "+%F"], env={"TZ": "Asia/Singapore", "PATH": "/usr/bin:/bin:/data/data/com.termux/files/usr/bin"}, text=True).strip()
title = f"New {os.environ['TYPE'].capitalize()} {os.environ['DISPLAY_NAME']}"
p = pathlib.Path("CHANGELOG.md")
t = p.read_text(encoding="utf-8")
if f"## {date} - {title}" not in t:
    entry = f"## {date} - {title}\n\n### Added\n- **{os.environ['DISPLAY_NAME']}**: New {os.environ['TYPE']} project created from a pack script.\n\n"
    i = t.index("---\n") + 4
    p.write_text(t[:i] + "\n" + entry.rstrip("\n") + "\n" + t[i:], encoding="utf-8")
ALN_LOG

git add -A -- "$DEST_REAL" CHANGELOG.md Package/ changelog_views/
if git diff --cached --quiet; then
  echo "Nothing to commit"
else
  git commit -m "feat($TYPE): create $NAME from pack script"
  git push
fi
DONE=1
rm -f -- "$SELF"
exit 0
#--- ALN PAYLOAD BEGIN ---
#UEsDBBQAAAAIAAAAIVD0UOlrOAEAAOUBAAAMAAAAQ0hBTkdFTE9HLm1kXZCxTsMwEIb3PMUvZUCKSJW2gqFbKTCgiiJgQwxOcokN
#rl35HAIbD8ET8iTYToeKxfL9d/f9d5djI4XpSdsev98/WG/vV9d2qDXdDftDlpVlmWV5jpf5rJpVryixqBaX5XxeLqsQ3CrHHo+k
#STDFwhzrtqU2K1EUEwcRVBQrPDhixluIIHqhDEapQjp8vCQI5eAttBhMIzEcRuFaCNOCteql11/orIviLLGfpSPClbXsOcJvROiK
#jMQfmBjWEGyHJepUdZ5oFOuSAEed0pohOk8OF2BqrGl54icyNnYwHltRk44ma5zKOsoYlQ/G6NQHlUz9nkKmFg4s7cgIDxptmdKO
#hj790Vxx3HYaQZl+Mt2ZNOOu6/AUuI2MphtpY//JMVcIhdb9k0LT8ZQH0byfcdjH+4AOC/0BUEsDBBQAAAAIAAAAIVCdWBy1WwYA
#AFgOAAAOAAAAREVTQ1JJUFRJT04ubWS1V1tuGzcU/dcqbm0kaAxp1CRNCghxCsV2Ho0dG3ZaozD6Qc1QM4w5wwnJ0UT96iK6ia6g
#/1lKV9JzyRlJjpI0aFHAMKRL8j7OPfehXZoev5ocmmam5Q9NWdNfv/1OU2UpfLlUvqDXhZWSzuVcaa2qnJ4Y47wbDPb2niz59YVv
#MmXc3t5gcPXV1YmqZGrF3NMTmVmTXv/ydeF97SbjsSrzxBVK6swlyoxnIsvleHX/1r1vuhejCy/gDgTnUkvh5GhmVV74HH5U3zu/
#1HJ/roUfubeNsPK2NrnZL3s9d9YGc7jfzJLUlOOp1rJyB1YKr0zlxicHZ0ejg8Y6OTc2l+4O+/7U2FL4f3A4Xhol0DA9eAknb313
#gP/4Pj08PH21Kbg8PT8+HM10I7e9/rduAvYzK52jN5wgkQtVEf5KlY0E0uYNZSGZ4XxIjeOUmUqSmdN9moXckS+EJynSgmxIK2t4
#QE6mpkKonMnHNM0yR2JTG7VMh5USUWU4D2ygA9NUnrSYSR2Vu8K0bEf2FmbCJvQCB43C21qLpbSO2sJQK/BUvvNWUGlmSiu/hFzB
#qHxXa2MRwJBqYa9NY8lYmjVKZxAmg8HuLp0upF0o2Q4GgbHCUcUJ0kM2XlH9IVZR89I0hCRw3Oxjh1wuPSKKMFDduIKauhU2C6E6
#zRzUS0ImWJjQEQMYrznpepCX7GYPUkLT+KmDwa1hJnBV2uCJqyUMKD8MhtihbVQjoPhHpaiW4VkhFjK8YOm80foDvEnB/ouKFqKC
#RNC6NPl1KqrK+AiNb1W6CUaE9qVc0lMwsQGGLNil2CdCbxiMaG/vklP9XNTwH/U/ocBMJlwEvIfSq/IG1Fo0VVoAMvajqTsmIfEe
#yjt4e+re3SRuEqw+R7hg0qWx18FqSLyZz4P+3AI0vNbIZW74MUuDP7PGe1PdIIby6xJaxc42nhmT0WtDLyvTsg3Ya9keX7xowLiF
#0MHvabaQFUOE/OtlzCDjGnk218tA31yrLHxwrSrL8CnVqpyF4rSstBVgQxJh3sz+MWf/o2BPP8mSQMGuSk3jI4IR5LlayJGTeQmn
#A0dCtUZqMoH7oxrUjNn7OB6vAVY0yQ4JlDIqT6TctaJaFDSJmQFDGdfCeEgRvoEfBhKLik6vo/VQPQH99XuwE0xGm2Be+g6X0ypE
#cYpUX6AXpcXHSaigeIOpE34HkG+KoKPLeXDESe+RDMdtANmMJ5u9zwQdYFmsDeYgrv7o5GBwF62g4om1VgfVIQngjI7tIy2QD7nl
#F1MPWerNJ4N7STgcIvow+z5L35szYEXg+wldCsDziVaCIQtty5Bvdq3rGLEfrcdAiPPAlDVmUWzLA+C9Nd/pKFOctgndTe49TB5+
#wzhVspUWt4/egUiKGYVymXe9ZEKv2LSVbxtlZYZr0xRTdiH5Hk5/lg51tBaN5lahQeolU/En6JurVESTDiCDISkPTJkNA/gil2FG
#oJ1yIXrpcMT45KKUMSi+Di85+DNpS4WmhWnL4XVHk43FBtIzawARe34VhvFTHsa9dD3I27ZN0tWwDgO9lOUMg24swmBPV4O9tuaN
#TL27Q+//pCse84fH2wrLtJaZDopQJBZaKhedGmMTeCQIq9l8f+c/2N95/AhbDjmbrtVY0SZxJ2GjIINHEr5oPRmXoOJYONDZjV+U
#gkUbDr2p8x0S2u/vrFHcwVaR+WJ/59sHt+DMWDymrbg+A8P/73/MzYbvUbDtd6DWs0ZlEmuyjPvR1HurULiw9ml2nfNi4eg2dmz4
#u+ioDV/JxhMb5CAxvNx4yuVwEKPrNYOhvSTtJGHPqZnlnusATaurQ3QH5ainBBfIAr6b6LjzkJcurny4gxrnpzeNn0PsVgFO0NxC
#xVk5arC4iSxaCA0RjoNybIAyFH3qsetV0qtf4VJm2ipcny1rxh5by7GqrruL2Li4Jxe8XKHwFRoJBoNxCsEtoRy8giuHyqVaoNNY
#nk2wqjgOaqrVI+S/bCpeLvuQwz6qXPAZd1c31y0OLmdN6gMi/cWa45BZaKBoIc4ZPGJkA1Qn5o2IM/1EpdY4M+fhNRqNBoP3f3xR
#TuNlUOkCYxU9/HaIDSYRLTYyTJQMnWq7DYssG/F4+OD3XH9cGrTHGz8N4l6a8mAYhrUsiteaz46wrcdVB+LYonorG22wszC8EcXf
#UEsDBBQAAAAIAAAAIVCHUMqkqgEAALcCAAAJAAAAUkVBRE1FLm1kVVJLj9owEL77V4zEoYAgUdsbN0pSidWyi7a9rVbaiT0JXhw7
#sicg/n0nWWjLLZ7H95gvE1g/Pq2K0FeOHvq2U6oIZ+8CGuADge5jJM8QyREmglDDfH6/MZ9DHSLsrCcdsWb4QSYGfYTSWLbBZ0pN
#JnBDVWopCHvUR2xoWGyRVwLxnrUajQn+fRwobCTNYK5bw8TrX2H3/DC9rc7epgfmLq3yvLF86KtMhzZfO0c+bSLhoCblu82+XG76
#mEjYG0o5R6K8RevHVvGYrwewlL+U62JXZq2Z4AmtQ+FbCs9SerPR09YnRudGXKW+ZnB3uu7qsU/WN2PFWX8ErMKJMvUtg+eO/Fi/
#uSQDtXUEZxH/3z05gG27EBksZ+p7Btv6jkAHz6I+AY4l6SFD2yeGioD8oNtAog4jMrnLAlCzPcm34IH1cAl9hHOIznxJMscsetNn
#akNOYvMzptHlT4m6wZY6hxeo5aZ9pLQQk4MSQyLEyVPu3slCZZ3lC/jAwwx6A0GER+hi+Bjitf+QF/KLXQ/3WvfOCVbS0XZD721a
#lL82L9v97+3zk+Qxy9QfUEsDBBQAAAAIAAAAIVBzwDvZLgAAACwAAAAvAAAAYmVoYXZpb3JfcGFjay9mdW5jdGlvbnMvYWxuX2Rq
#L3N0YXRlLm1jZnVuY3Rpb24rTs4vSk3KTyxKUSjISaxMLSpWKE4tUUjNS0zKSU1RSMzJi0/Jik9OS1cw5AIAUEsDBBQAAAAIAAAA
#IVDPXnOX+gEAAKYEAAAbAAAAYmVoYXZpb3JfcGFjay9tYW5pZmVzdC5qc29upVTLitswFN3nK4RXU4g88iNOnFULXZUyLXRZipGs
#K0epbRlJTglh/r3yM25q2sWAsHWl+zj3cXTbIOQJpStqswtoI1XtHVG47Y5PQDloJ96c5OSaVuAk78Pnl+NH1bISPrVVg54ugU98
#8s7bDmocTK5lYwdX3lcNxqBzp0kLKmvklj0BolIjqxDvHQ33v6Q9oQhpELIsZV0gppSxxkfsilzQb7blUjnxRVlkwVjgnbPCwfKn
#4G0reRdV5IIEkCSYQBTimOV7fEgjgYN9wOM9JFHC4snmnvf3/gChYDtuyLzp/z9Gi0rWGdSFrCH7h3GYTLtkNHff1760leJtCWa2
#uo2Knr02fY05tdSbzOesQr5PA7474CBPCY4JO2BKGWARCsYFJLFbd6u/oS3ALXKbshsAjhBXMA1tvfsvaV20tOjvzvRCH+8n1JAm
#5LDjAY6jPMexCFOcspBgsYsTRiCPwh15E+rZFmqrr3eo5rlyA+efjTfktRl13Yg2UHOoc7nWg6E52TTu7123IddU2GcD2sFbw+qF
#fuBo8BjItKyh+c+VIEKVjlxzEOdk9jqdDRxDHcmO6MtCoYJK6WtmZc9Ostq0R/9C/C/AUmM1wpxVBZb2Azo/DYtC9I/BRC3a2pPS
#ZtFM705k7w9ONdqVPbfZNG2Uc+ewY8zm9TdQSwMEFAAAAAgAAAAhUK3yCUNyAgAATQQAACMAAABiZWhhdmlvcl9wYWNrL3Njcmlw
#dHMvbGliL1JFQURNRS5tZHVUy47bMAy85ysI9NIFEmcXRS/ppejjUHTbHrb3lSzTthJZEkQ5hv++I3mDAov2JlPkcGZI+Q09mWRj
#Jh8yy26nnG2PisbgOkGMVHMWRb11LLRyPpF2jlwYrCFnrwhaT0oqhBwnbX2TRe3JhCmipqMcXl0DrtntDqRuySdKPFjJnITUEpLr
#Gt3j6+uVfZamRh6D7hS9TazBKo9MwR9D31Pv9LAnyTplIU0Ph2zNBfRCvNv/Cyw6vXJ6inrxFQ66nFAbgqA+eDCRcnfX0BeO7Lsa
#VB8n69kkAB2F05UTFBzoEV0ocqINtMjY4ILnDZIYuSs93N9T4SU0x+LHuz11nNlUysIm+I7O8wQwtBdaRhhH2qY2JM970jE6yzV3
#KubPcdGpI42qPqR6vvhgLq02F3gxhgU+fqr9P4fZZ0WLzSPK3x+Ehwk+UKsTXExhHsbqpjbZQijCRdiv6u2p3ogJidtQmoT2DM6Y
#OSnt/HN3fjb9ABd7feEXD0ix1y3Gru7ICrSh1Uqqn31tIMet8IiBZW4mc7tQH2ozhVPVpdBfkcxt1MU21mYkoxO8RJpNFBaPDYtr
#Q79RVpagtEt8KAvy2vWGflgR64ctcWLty4yK0m8Y8Czcnf4jbk83hrfwRl019DOQmSWHiWzmCYCJ4KzNmFRB/u4LR2cnm+UEJelq
#r9pVcboruzinssRuxcQuNka8lG3uvVtBdU+Ds109yGKnqZ4M4NqiA73w6hYQSZsDf+cHm2CN0zJuUw8wDBtabcyjzni+Eopm0N5q
#X1y+vSi0y3C7EC0jKXt5sD7OGdsZsO15JQ3q+FsQbLa9BXOQGfTEze4PUEsDBBQAAAAIAAAAIVCnGN2N4QUAAHgRAAAdAAAAYmVo
#YXZpb3JfcGFjay9zY3JpcHRzL21haW4uanOVGNtu2kj0PV8xsbSRvaFO2m63KyjNEiAJbYAqphftCxrsMbgxHjS2Q2nL9/Q/+mV7
#ZsZjz9hk1UWKEOd+P2cSrTeUZegb2lIWBy2U7tKMrFvoGq/JmAYE7VHI6BpZf6+jhPgMh9lZStgDYVbnyKdJmqFx79P8cjr1Zh7q
#oucKeje8Gt3ezmej/lsOf3p+rjCXvbu5N7weDyeC44WC96eTq9H1fHr5ZtifjT4MAWfhOJkHn+d+uLRqZJPeWFCQBC9iEtTRV+8n
#IGQ64SRhnvhZRBMkpZ2lGc5InQHsvRt6N4cMHo8m897orkT9UbFObwfTj5MS86fC3I6uZnNvdjecXM9uAHHuvij9fPce1Bi4ZyXu
#5v0ALPGGk0Ep83lph7A7BVBCtmiMN7bTOYpJhooQACJjOZGwLPLv+zRPMq6gc1SGAFg9LsZ20LcjBB9GspwlxQ/+WVCaZmlbS2ur
#xG0YXTKSAva8Am5x+iZfb6Jk2UYhjlNSoRiJCU5J0EDgiM3AQlOQT2kc0G1iAFd5MCNfsjayLAPYW5KSbt852lcuLkkmXdzEeEeY
#cpRHRUQQIiIj6QJlQeRGAQSTk0Uhso8F3tGCohir8HVMXOqmurCWhBZUez3SAmEYzEgIQV31aRJGyzIxGdtpBgizRI+6qU8ZWVDM
#Au7AdPGZgJgHYtf7x9EdEImqs+MgeJy9haze7QQNaA7FhXiGLc3p/ZEpFSwZRGuSpOCQbVGYDwJuOS7Lkz5dr3ES2LXe1MTJAn/A
#cc6j/D/9vOB4j1Pb2nDQpFcNUmjodlGeBCSEkRagC9E2qF0gj7uiYyonfZz5Ky2U9XaTlFo+fZxc8iaqFSBPoSqQ9CreQcOg799R
#CbqOo6AOGyUfoVqYAevH0XpRJ/S20Rom9FLPeVFwovUMh0Sw13y6d5UEiKAa+aq2C3ZJB0FReNfL2UMEweIGNLG94IEkwGnWeByF
#9XgUOY9gmOlmfADAIGJE8ClbJG1MkmW2Auoxzlbuarehmc353S8tIcf96nCbnuo8mzxdfQKWghCdFVIc9Ls5ietM/5RMX3+NKcMM
#zC996RzoYkni4s0m3r1NqH+/wP69/Q19aUs7W+hru1C+b5lLxPmvkjS1PK6pUCI0tNDTwyrM9q6rqiqjTm30wCKP4uAmD2xjlMpA
#hVEs+0fgXLlw0OuutnJK0RfGuVCC27IEwphSJlW4ajdBsmzj+DgzRDiFl3wdLDDj94ElISFlyObgSOxM+HplcALk9FTvL85+CkXC
#CQufLpD18we2wD74/sty0CmyvlsHtgCgF2JIILmlf/4ILSA2IgK8ZxyoHVgAAtKXNgcL9VzQS8cyei1d0S0PvaxDtYqMFGSwUsHL
#WpakndIGuWJPT6utKHj4dCwJ+GLmDadz8DzWr5jGJi2Zu8KSThPLJZVzWJweckDQxPMZIckgSjmEb92e8PoSM2Ghc2Agw0m7OTh8
#1FqvnwyV00ZCXmmpaPqkClDFzBRRlifERy/P+pLWFeqSmnrM+Oy1GiMw8B81D9XXm4jEZ3nBVZM4UkedPuKWjPK9Gehk0+RaQKuY
#KapmiNTZZ5oucepWBFxjYx10SAmrx/u48OVwZDU11fquB7BKm7pJ0Wt03vRHYZ88aUZ0w4Mt9KjYnpwgeVm61cmst1wFrZiqqCp5
#JyelEcdlPjRgzc0GpswBH7jGy6ZBWjrPF/x5E68mt4mrnz/NsEk+FbRD+mpPq1+rFTHWtTtDz8nhmWiMTf5kqq5v9X4yJmD5qPrt
#kWcjj5N5ghmnfadWY8fFLdkIUer64CHTnxn60tXrLIabuHgTevAEcbRlVhSicBnRsDrVe3H8TkBT20gPl8VfBY1XkTSsmqK6GZqq
#KOBqCg/uya4mXrgsdKxwaoPwgy2augGkF4axob26MaQXOIS7eMhPzdQVkFuK4c2QL1KfRQtiQya7r8s37oEsyP908OfJKAFRcM+K
#/MJZxMsC/pp6pPPeBm8TXRPhWE2d6YXAunpAufB/AVBLAwQUAAAACAAAACFQnX2vNl8GAADPEQAAHQAAAGJlaGF2aW9yX3BhY2sv
#c2NyaXB0cy9tYWluLnRzlVj9UttGEP+fpzg0U0YqjiBN03TsADVgwAnYGewknXY6nrN0shXkk+ckQUjC8+Q98mTd+76TyaT9y/Z+
#3e5v93b3nK/WJavRZ3RXsiLtoOq+qsmqg87xilyVKemgNwW+Jww9oIyVKxT8scopSRjO6r2KsFvCgt7WVlLSqkZX/T9nx+PxZDpB
#B+hZT1GvB2fDy8vZdHjymtOf7u9rznH/ejYZnF8NRkLjuaafjEdnw/PZ+PjV4GQ6fDcAXoALOks/zJJsEbTERv0rIUEonhckbbPP
#3o7AyHjERbKGJnVeUiSt7VU1rklbAfy9HkwuHnP4ajia9YfXhvWrVR1fno7fjwznN825HJ5NZ5Pp9WB0Pr0Axn783MT55i0c4/F+
#MbyLt6fgyWQwOjU2n4EfWzmtCctwQtBxWVb1hEeAPm8hNOc/qy6izWpOWA8oa1YuGKk82h2uXjWrdU4XXa5REEw5mRH4VpHUI+Kc
#TfPkxtNPgJ2Wd9SlLZt0Sj7WXVTVDAwrUn9BrNCD6/hrWiY3c5zcqMri3uP1urg3jDCOY8wWcHJDbygc9/c/URfdlnkqTEmERPIq
#wIWSO3SF1y/l8R0HmMMw6m0VpEaqNkC4Zg2RtBpiOykbWnPkAVlTHGBPaIdwZgtkRuqGUfHVIm7LviPoFvd9SXBBz3BREUm2oDtE
#C7pStogrgoE7CAxBgC34DwIhE8uCSO/DtcC6q27zZmQcEYEooCGRjUFXqcV5GvG05hkKtwU3UhhoFYtZz9KruHJNdCRVSDxYMAXR
#95qRDABcnpQ0yxehSr04sWb36mThi2hacZWUjMxLzFLu83j+gYCZWxK2+0ikvUZoQxGn6fcVOyjoX47QadlAFSGey0DF+bBlrcHZ
#p/mK0ApCCIMSWqOgB1HMGnpSrlaYpmGrKykzsqJvcdFwMP9nVEecP+HSodMSlWVb+cr6wQFcqpRk0MVTdCTuA+oq5vaBuAoQFkpw
#nSwVXO3bw8N205VgKqpps8hUNxF2eMJ0LVRnxT1cB/TlCzKk8yJP27QhfQ/FwTzaSZGv5m3ByV2+gsG00BlWtSUulq43CfIKhhpE
#ojQBOT3pZOkqRSkFcGhuPGnYbQ4w8WM3uf30llDQbBVykWePoGKqWaU9hwbmevQOCKc5I8KGdEtKFoQu6iXIXuF6GS/v12Udcu34
#Y0dYiT9F3L2nVmPdVMs/QUGJoT1lI0I/++PHV/nLqHz6Lyo1NGtSmxgQrnTj5l9b/b7nXWOpGrf6/2f0sSt976BPXeXSQ8efptFm
#pVq737OsjAqLHfT0MZNto7oo7I33y3/e5EV60aSh6GRuZ430THSyneWFvEtCOpZDBB0eOGNEnHPkrUeC1JV5z4qyZPKwWM8ayFLo
#LVp7nnokAuM9fo4Z34QC/jsrGQo5MRcjED5eelpA2d3VN4or7kJVcCEVwxEKvn3FAfgFn78HEdpFwZeg1d6BNReIIDlsv33NAhD0
#oge9PU50FkgggeiLkJPF0dzQiyjw71e1LO848v4VU4OmlYnWrathhkLYfvIETNI1OVV3d/XcE/K8QRo2n8L8urnyPJHt1c2blUbx
#QHjQ8zncgmrBSDeEkk4SRgg9zStO4TO1L6I/xkx4FW12ZNjh1z/sO3p2t3YEMKdC9nL00smOH5GuQYmVq2qqE1Bxq9POYfcIrd+2
#axERdw8R6OmPOqAFH7ZMjB/k3mXba65XMdu9FqzkEzF1hcb0XFB19rWMH7le1qyHkq43O6DbCbTpt1Z3gdtWHrchckzqIax7kYu4
#3hbRIdr3fdWcJ09aEK05dMKwBmtnB8ktL7abq70YlmZVTMmoBVha3NkRP7cNwIrQisijGkh5R/SeW56YiZNP4X2fp1uqpbcWlAiI
#PjhSRUKzeUTrefejTCN37EcGbb9X2WXYvbf8TeLvu/qR4jQi82756TtPVg6JXYS8VbrnVMy22us8KKo4gYiY3uPt5LMbVAFbqHp2
#TUitnl2HUkOMFFVXchcoM7se94tCNqMqNLs4t8a379ZTA7k9zLjtmAeAwLTy+YbcOyZFcMLuElchGGxdpipOIW3Q8MxZZqhLV3EG
#S+eAb3RVLCiXJYaFvJlXCcvnJAwjdHCoHoQb8Mp/UPjOP+RPXlgZRcpg2eDJ5t118xAZ5mSN76h7DOFcc5bvu+DFLmjc9r9QSwME
#FAAAAAgAAAAhUDLxIMAuAAAALAAAADwAAABiZWhhdmlvcl9wYWNrL3N1YnBhY2tzL29mZi9mdW5jdGlvbnMvYWxuX2RqL3N0YXRl
#Lm1jZnVuY3Rpb24rTs4vSk3KTyxKUSjISaxMLSpWKE4tUUjNS0zKSU1RSMzJi0/Jik9OS1cw4AIAUEsDBBQAAAAIAAAAIVBzwDvZ
#LgAAACwAAAA7AAAAYmVoYXZpb3JfcGFjay9zdWJwYWNrcy9vbi9mdW5jdGlvbnMvYWxuX2RqL3N0YXRlLm1jZnVuY3Rpb24rTs4v
#Sk3KTyxKUSjISaxMLSpWKE4tUUjNS0zKSU1RSMzJi0/Jik9OS1cw5AIAUEsDBBQAAAAIAAAAIVDp0qMZLQAAADEAAAAMAAAAcHJv
#amVjdC5qc29uq+ZSUFAqqSxIVbJSUEpMScnPU9IBCeUl5oKFHH38rFzyS5NyUr1KcwuUuGoBUEsBAhQDFAAAAAgAAAAhUPRQ6Ws4
#AQAA5QEAAAwAAAAAAAAAAAAAAKQBAAAAAENIQU5HRUxPRy5tZFBLAQIUAxQAAAAIAAAAIVCdWBy1WwYAAFgOAAAOAAAAAAAAAAAA
#AACkAWIBAABERVNDUklQVElPTi5tZFBLAQIUAxQAAAAIAAAAIVCHUMqkqgEAALcCAAAJAAAAAAAAAAAAAACkAekHAABSRUFETUUu
#bWRQSwECFAMUAAAACAAAACFQc8A72S4AAAAsAAAALwAAAAAAAAAAAAAApAG6CQAAYmVoYXZpb3JfcGFjay9mdW5jdGlvbnMvYWxu
#X2RqL3N0YXRlLm1jZnVuY3Rpb25QSwECFAMUAAAACAAAACFQz15zl/oBAACmBAAAGwAAAAAAAAAAAAAApAE1CgAAYmVoYXZpb3Jf
#cGFjay9tYW5pZmVzdC5qc29uUEsBAhQDFAAAAAgAAAAhUK3yCUNyAgAATQQAACMAAAAAAAAAAAAAAKQBaAwAAGJlaGF2aW9yX3Bh
#Y2svc2NyaXB0cy9saWIvUkVBRE1FLm1kUEsBAhQDFAAAAAgAAAAhUKcY3Y3hBQAAeBEAAB0AAAAAAAAAAAAAAKQBGw8AAGJlaGF2
#aW9yX3BhY2svc2NyaXB0cy9tYWluLmpzUEsBAhQDFAAAAAgAAAAhUJ19rzZfBgAAzxEAAB0AAAAAAAAAAAAAAKQBNxUAAGJlaGF2
#aW9yX3BhY2svc2NyaXB0cy9tYWluLnRzUEsBAhQDFAAAAAgAAAAhUDLxIMAuAAAALAAAADwAAAAAAAAAAAAAAKQB0RsAAGJlaGF2
#aW9yX3BhY2svc3VicGFja3Mvb2ZmL2Z1bmN0aW9ucy9hbG5fZGovc3RhdGUubWNmdW5jdGlvblBLAQIUAxQAAAAIAAAAIVBzwDvZ
#LgAAACwAAAA7AAAAAAAAAAAAAACkAVkcAABiZWhhdmlvcl9wYWNrL3N1YnBhY2tzL29uL2Z1bmN0aW9ucy9hbG5fZGovc3RhdGUu
#bWNmdW5jdGlvblBLAQIUAxQAAAAIAAAAIVDp0qMZLQAAADEAAAAMAAAAAAAAAAAAAACkAeAcAABwcm9qZWN0Lmpzb25QSwUGAAAA
#AAsACwBHAwAANx0AAAAA
#--- ALN PAYLOAD END ---
