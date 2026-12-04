#!/data/data/com.termux/files/usr/bin/bash
# ALNStudios pack script: creates MCPEDL/Addons/ALNAutoDoorCloser from the payload stored at the end of this file.
#   bash ALNAutoDoorCloser_1.0.0_3nwwjd.sh          create the project here (Termux), build worlds, commit and push
#   bash ALNAutoDoorCloser_1.0.0_3nwwjd.sh stage    copy this file to MCPEDL/incoming/ and push, then run the GitHub workflow
#                            "Create Project from Base64" with payload_file = ALNAutoDoorCloser_1.0.0_3nwwjd.sh
set -e
SELF="$(readlink -f -- "$0")"
SCRIPT_NAME="ALNAutoDoorCloser_1.0.0_3nwwjd.sh"
NAME="ALNAutoDoorCloser"
DISPLAY_NAME='ALNAutoDoorCloser'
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
#UEsDBBQAAAAIAAAAIVD6JRbf+AAAAGcBAAAMAAAAQ0hBTkdFTE9HLm1kNY8xasQwEEV7n+KDOxMZ25AQtjO75ZIUKUMKrTWxBbLG
#WDKOU+UQOWFOkpFgGzGa+e/PnxLnSfuRHI/4+/lFf3059VvkC/N6dhxoLQqlVFGUJd7buqmbDyh0Tfek2lZ1z/J5O/wwreztNxkk
#LiR1id4YMoVCVV14uznKs6yuqhNeF/LWj5DWIHtSqbEzG/K5x8tCK0xCbgcko4F2gcHChTtFAXEizDoOU3LIck9fEZFhI3TM86Bn
#EfFMPtY5ULoQ+bx7FIme4ICwJ6MwbUJ/RonwiEADexMekELsWnz3yco9GovTh0isYNE6J69IEm99Xpwsd33UxT9QSwMEFAAAAAgA
#AAAhUEt/3CMwBgAABQ4AAA4AAABERVNDUklQVElPTi5tZLVXXW7bRhB+1ymmNhI0gkg1aZMCQpzCkZ0fxI4NO61RGH1YkStxY5LL
#7C7FsE89RC/RE/Q9R+lJ+s0uScmx0wQt+pLYw9mZb2a++fEu7R+9nu3XTh9obea5ttLQX7/9TudtmWRGl+pXmdKBrhe5JFaxJMqU
#+EHktUej8fhpy1bOXZ0qbcfj0ejyq8tjVcrEiKWjpzI1Orn65evMucrOplNVrGKbKZmnNlZ6uhDpSk4H/TsPvuleROdOwC0EZzKX
#wspoYdQqcysjZfmDdW0u95a5cJF9Vwsj7+Z6pfeK3s69jcOVclm9iBNdTPfzXJZ2bqRwSpd2ejw/PYzmtbFyqc1K2nuM/Zk2hXCf
#ARyUohgW9uevAPLO93P8i9/3Dw5OXm8LLk7Ojg6iRV7Lm6j/LUyk/aSSJelSUqN1yj8aSnRVoYApCuXrpJylUiJpCwg09C05rSfk
#MugvtMvINqpckc1qR0ga3j4kKxNdIlSu5BNiL6wigtVFSxlbFrnVvcVMElKRZKwWlKRVqYT3CUErDexJPXsaba5IWMYdd4RKmEds
#pbAyX0swbCVUOaEmUwkA1hzEAuVnT8LRlZQVpVzi1ttsRGt9APFotLtLJ2tp1ko2o9GQH49JLxFCJVRIDGO+DrULBg74mxUFgtKF
#LF1M+9cTExIXUOuS1WFUN0DcWW6pETAI/Ai71TVZ54tRDm6BOabXMMMpkzkMiYVGCUKOEmQYRaal0QWtRanyXNDQICHMV/DyDPSo
#jbQs2N1uUt+9o4jG4wvO2AtRcWzj8WyoJnMFAYTC3s6fvtKQqT73CMShVHqTv1K+dyzgBJZIQMuJ5ootdW2Ic2tjj+SFbuilowvU
#3yM541aOklwlV58q0hZBuThws5JwbILB50BNbzS9KnXDBrvpZKQ3gKnVMMl9OVg4VNU7cm0lvY+lSLa+oS6esq7RXhB5vVAVX0Tf
#LEwYZMf/n4gyAJZreFPLrv4SHkvtqMphP2XCi+0+iEPJeIxSGKO3FesQVG596DDhYa+MrqtAPftxv07AG5lceUb5h0H+ORremstj
#vbA+NOtAvpB9n4WY3mTKImJULdUAwUHmGNa+f2N6iZXR5YuTbq8UokElZSJqsBzpaKXxpvlhqCoe9mTrR4InGxvwGr6QHAC2wDqU
#zchci9DGmCh56pXZpM9Nyvb4m1OFDMkm5h+y/SOvrPsxHZa8W7ySD0Z5DyZYi0cP4msE/VSPeJwZVxe+s6Fz+pkSj76N6YJHY+By
#SAzH1I3gMEQ+Hrwe71wXFab/QuXKtSNU6cZGpcNU8XqY0f34waP40TdQOnwPbIrHlshp2c2HGUYNyeELkveuRof4n1PpZOLkQAtV
#2ioIlqCN7919THYwitVh6mcJpomNKFoaJcs090z6CS6WKhEBlkVC0V0JrzGZTnx9nLSdtxX6K0TK37uFdSpNoazlpccxd59mW/cF
#pKdGe3AzuvQ78RnvxF662adN08TJsDP9Xi1ksQD/psLv12TYr5XRbxG1vUcf/qRL3rYHRzcNFgm4nHtDILOBldIGUFMs5MeCMiOX
#ezv/wf/Ok8c4NsiaZGPGiCYOpwE7BUMcL6UvuRKmBfboVFgrnZ2+LASLtgC9rVY72ONub2eTxR1qVOqyvZ3vHt4BmKl4Qjfi+oc0
#/P/4Q222sAfBTdyeWs9rNGKOxunOVueMWtTs7dPs8n1v6S6dSeBdd1wGVjLhi/Fy7hCQdvOU+T8P0fWWwdBeknSSsKCY5Y77ABOp
#61J0HwZrTwlukDWw6wDcOsgLXE+KLw8sN+WX7nXnZxDbIUBeiL7jjIzqqpuW/egGcFCOHVCKSZA43DqldP7YT3HKePVFW3HuMfOP
#VHnVKeZtv/71Ep2uMGaMrHBJILgWxsErQDlQNskFD99ZWBiK46C6HB6h/kVdYrQNIcd8HqiwUaA7aG7mHiCndeLCZdspVhxHGPg8
#QqzVeMSZ9ak61m9FuHaOVWK01f58iqJoNPrwxxfVNCiDSudSGMzxuz427RcsbjCsixST6uZsFmkaaYz5W/686lUKjZm4dRSQxdWG
#2cpHQVgMfl9M+t3Dv022189kKzenh7iUcfiuRQ5xGGA9hq0h2fmeXIvxb1BLAwQUAAAACAAAACFQiw9kSqkBAAAZAwAACQAAAFJF
#QURNRS5tZJ1SS4/aMBC++1eMxKELAkdtb9zYhEpI+0Btb6tK69gTcHE8kT1ZxL/vJAvbor1Ue4vn8c33yARWdw/LVc9UEaUyUMak
#VEXHGMg44D2C7VPCyJAwoMkI1MBs9n5rNoOGEtz7iDaZhuEWXSJ7gLXz7ClqpSYTuCArtRCUrbEHs8NhsTW8FIhn3VrjHMXncaDy
#CS2DO28NE09v5N5zgJvL+vTXzZ65y8ui2Hne97W21BarEDDmMqEZGOXivtyuF2WfMgqDHeaCE2LRGh/HVnVXrAawXMipxfWp6Shn
#EzObEEY4pT5ruHKuO8vrs4+7sRJ8PICp6QW1+qLhscM41i8C0UHjA8JROP9jJRP4tqPE4Fmrrxo2zdUBS5GFdAYzlqRnGNo+M9QI
#GE0dBDhjZ5JhDKc5GMv+Rb4FD3yEE/UJjpSC+5Rljln45tfAhohE5mtCo8pvkvLOtNgFc4JGrOwT5rmIHJg4FCJBnmJ3Jwu1D55P
#EImHGRMdkBBP0CX6PSTr/yLP5Q87G/fU9CEIVrbJd0PvY2nWger/S7Oo1j/K75vtz83jg27dVKs/UEsDBBQAAAAIAAAAIVBhwcXE
#igEAABwDAAAbAAAAYmVoYXZpb3JfcGFjay9tYW5pZmVzdC5qc29ufVJNb+MgEL3nVyBOWym4Dk7cuKetusdVLz2uVtYYxglVDBHg
#rLJR/nsn/qjTD/UCDMx7M/N4pxljvHa+gVge0AfjLL9ncn653iJo9BSeKKLYQoMU8YffT/cPbXS/nPOPOxfQsx+HRZIm6Q2f96ka
#g/JmH3s6/ny0auudNf9RM+3aaoe0OR/YPxO3DNiKBVTOagbEK9SFNGHVkVGp59hq48LI3LZGXyizvFDFWlciywHFUtUgCr1Yikze
#SblKUa7rbMRMg/3pLhhbzIdD+nbo9r8DojG2RLsxFstvwDIfT/kAp/Xcadc43e4wvKFOQyKPx30nYq8PHwn4DuymhU339gIH+PiO
#NvrjBAy3DRibvIQpY1RG1csqz1Ilag1SLNOVFGusclHIQqdFVsuqggn1ebyrAa/0GRXqh6QxZ4Na9Nd7tBqtMl/N2wtRjt75Scqi
#8lDHW/INFf+qEy6TuyTlH+o0GEFDhMmQZJYtmeiqd35lmHcfuvfUh4rlKD9oTaU++YN3Nr5Az7PzK1BLAwQUAAAACAAAACFQ53+A
#qTYCAABzBAAAIwAAAGJlaGF2aW9yX3BhY2svc2NyaXB0cy9saWIvUkVBRE1FLm1kdVPLkhMxDLzPV6iKazJZOObE1u6NxwG2iiNx
#PErGxI8py7Op4etp2QkJUBwtS63ulvSGvtrspkLe7bPJy5YeP37ePs4lPaeUn3wSzl33LbtSOJKL9LJM3Ep6ehmZ9rPzA9kUJudZ
#iF85L7Tri+zogAiVhNcP2fVdt6ad1ErZBOOi5myJY0HBlFwE4Bc+OimchQqgBzCg0cTBayRFyzV8ThkdRyPkkxl46OmZJ46DptAO
#OjZa+F2WaNF1fRcq4C6tbcV2g3JEvxUlIGysyiUppjCN7Ce0XbVMm/wcIoELnXi5fRYXXDziO6IqFvmTy3t8ss3mUDawEc78xUcp
#NjpeZUdRtyZvFs6098meYDjYGVscGqxAVpHFBF6rlEpN6GCsclBr9IvOZtHu+j6kGQ6m7H6mWIwncQMDR2XYNDluPqv2i2r0RyRc
#6yseRqqzuRd2c3O3ur5c+EdfjTWBKTK9fXiAYVBV4wQHa2semsfHnOZJd8CObE/XVXrXaoTOo66TufqjfoONi79XBbpX+ohU53jb
#IamCM9uUB2n6sDwGO76umYOiBA4pL/+VifW9HEq1o0HaWUoKWCPZUoTCnp4ukcIBPiPRFXVZk+tAr4ld9yGmc8TcgyuyvdLMTJNx
#GYz2CwVT7Fgnq7NWiDbpFSCKJugn15m2U7xX1NQC/5XlJg+q/FKhnF6PFJWZWe8IyiuHugxndfF2ay2j8dPelx6goDltyvQp7W8Z
#VSxSDhluKKTqqCL77hdQSwMEFAAAAAgAAAAhUAykMqKEAgAAwQYAACYAAABiZWhhdmlvcl9wYWNrL3NjcmlwdHMvbGliL2Rvb3Jf
#c3luYy5qc41UW0/bMBR+768wPKVaMPBK1WkMilZpohOtNGkTQqlzQj0SO7Id1gv57/iSi51O2/yQy/H3nfs5tCi5UOiAfnORp6hG
#meAFOv1UUAZEJJk6lyBeQZxORrSF3s4fZjer+eL+abm6Xs1ilHIubnheFSxGVC5KsO9vebIDcavvYiRBGXGnH58bzpPalSDxL+lr
#JwkjkC9BSsq1HqkSoZq/IzotQDg64Uwq9GXxMP+xuF9df31a3N0tZ6slmqKfI6TPAW2v0EWM9lfo7BLV8VAYyi6t7CKQnXnCx8ko
#qxhRxqmMsvSGF2XC9J+M1jknL2N0sETnFulujTua21+lVIBTM0WWiUsQRaUSI8PPoJb6E6JBysdORcYFipwenmU6x/r1hxy0zvRW
#GdDnzVqzW6OpziSTjcnPRhT1HHN0/A6pH863LfrQWMXbOMDujrC7ELA/Aux7ZfseWzdxmkMzFJ10fr+9dTFg00TzFJ1M22CcYByY
#1HEryioIFXY6/ivp1kRXsH/p74uOy0puOltNTLV9ClCVYB52Mqr7zpI7Rsz8yIjklLxAGrYVNxM1bSaugwTdZcim5zDG/ZB20Mej
#NuocMZ00aOyW5beTRy31nBqWb6clB5w2+Y3fhudSa+IJs2pOszosLnaYSQCyQbocW139be1l2li0ZM8Tf7e04bltJoMqQS7BnyF/
#Qw3yXuv6wdausq6MAp6pVG4VLnVJo9YHu3OxXrIgZq/AlI7C7sw505KEqO9UbewwYlmtJRF0DVEEBjlG04+eR3Y47AWm8o4Kqay+
#MJmu1yaDVWBHRreIY9u/wdD5mzwKJuzv+pXYDare97NbksNKueQqshnwhpqbuo7NsLwDUEsDBBQAAAAIAAAAIVCbCc1VigIAACsG
#AAAmAAAAYmVoYXZpb3JfcGFjay9zY3JpcHRzL2xpYi9kb29yX3N5bmMudHONVF1P2zAUfe+vuPCUaMHAK1WnMShapYlOtNKkoQql
#jkM9EjuyHdYW8t/nj9hxyx72AGlu7jk+vvfcS+uGCwVv8LXi+CWDP1xUBXRQCl7D6ZeaMoJFXqpzScQrEafjEfWI29nD9GY5m98/
#LZbXy2kGBefihldtzTKgct4Q+/xR5TsibvW3DCRRJhz40bnBPKldQyT6LWN2nDNMqgWRknLNI1UuVP/2AU5rIhx8hDmTCr7NH2a/
#5vfL6+9P87u7xXS5gAk8jkDzbq/gIoP9FZxdQpcdhuLIpY1cRJGzKLTSR5Utw8rIKSkrbnjd5Ey/yWRtKnnlCpr2z8cVvGkepw6H
#3OGrlqc5fUZBBXHcE7B0qCGiblVuYuiZqIX+SZKjDqSGoOQCEsfCy1IXXD/+UY/U6vHnMUKfN2uN9McVuqRM9odZjYnLB1MJl6P/
#OT1b+NSfhbZZn7X7kLXzn/YfPu0Hgr3L6uxdAGgJyUlQ9/4elCLjmVkBJxMv2QVScyNFWUsGgoD5ryJaytCAY76hd6hp5SZwW72d
#/hNEtYJFeeNRF3lF7hg2syATXFH8QorBKK+cFpFLuBmUST9IPjuNPGJYDgyEEBpGMCBWR64IyowxjqzrMd4dEazR82cQ8QkeGPJd
#vXvJBuGqaa6S+uG38czFxj3K3sUV1KJcvOtLajgdhTsl3gVests+0rUBSCWJN3i8Rw7K2JnGkK3dN6E/gjxTqdy+WuheJXFj7HJE
#ehsSMX0lTGnJdrnNmI7kWP2kamP7gWS7lljQNUkSYjJTmHzuBVlL2yCi8o4KqaYuwzlnHI2lNbburMu2b9FYxKs1OZiBQy4ldqE9
#g/0swBdaV0nhTciK0bYJqTHxX1BLAwQUAAAACAAAACFQM7mbHMICAAAHCAAAJwAAAGJlaGF2aW9yX3BhY2svc2NyaXB0cy9saWIv
#ZG9vcl90aW1lci5qc6VVTU/cMBC951cMHFACIdBWXAiLSreoRbSi6tIzchMHUrJxZHu7m4X8945jJ3E+tK3UHCLHM2/meeZNnC4L
#xiW8gCiFpEsf1oxnMVSQcLaE/ffLNKcRJ4k8EZT/pnw/dNIGcvXj/u5h/uVucf1wfzO/Xfjw/Xr++Xp+23zGjPFbWvqQiruC5j4I
#KtWiDR+cKJcHWRZUBL8EBo9YLiT6CZHiCmaQ0zV8JYXrNTaykmyeMUFjY11QqawZlfi5kZ9oTjmRCEf7aejQTU03WeVRvbkm4qoN
#4T7T0oMXB/DhVK54bsUPnoioHUKnGoWJSB7RbKGJuj8zFj03gTRPBCIBUwLtEMTpkuYK4INGhDWgOW4QUzwFNTmVxSLTs435CEm4
#bOhEWRo901h3QOziZTxtZmbrLwyUbVDuoxm8Ca1M5liYTedXz2Prfj6A+61Py+UcxvRar4KJVOHEuT5lsESVuGrpwewS3BfYaEuA
#la4zBBsfyuEeqnM73NtC5Xk6UzXoECpYFcBvdpoO1tMT8FV+j0zZSrpuzYJI3C5kXcAeLugK4fmjSao73La2yEhJ+U3+EUmuSek2
#qU1ZE8bB1RXXnsASPcaYRH6rt4TreVYX0gRc7dtVNkhj2JvNWoK2wWuRprsyzVc0bHdtCkyo/E2Utkt2+k4i8QbVYZh0bYJjpMcE
#Lo7gNDjzwinkdgK5bZDbXchyAlkiUgHLPkIVCjkeKqJHKuehel2g0IMzXKv3wYGKeAnHb83yAt7162X9XCS3y1Y53ds4JCQTtNf9
#sYQs6fQmu5u3Vq6PWq6mDuo0e43X6+uEFmsFWPGdPn8dRvJyUktjhQ6b/u9j0huP3rUy6KlNrKvmf4my/jXD1CRgOT8oo9KYN1aK
#BqIK9H1nboWxGMw1qO2+7rk3dQTr50vi2OqkdkHtRk/WEXb9q6sdN03l/AFQSwMEFAAAAAgAAAAhUL5gxe4ZAwAAZggAACcAAABi
#ZWhhdmlvcl9wYWNrL3NjcmlwdHMvbGliL2Rvb3JfdGltZXIudHOdVVtP2zAUfu+vOPCAEgiBbeKlpWisoA2xiWllTwghkziQkcaR
#7dKmkP++41subdimPbSyT87lO+f7bKezgnEJL/ApY9FTAGfpjOYiZXkAohSSzgJYMJ7FUEHC2Qy2P87SnEacJPJAUP5M+fZokLok
#pz+vr+4mX6+m53fXF5PLaQA/zidfzieXbhszxi9pGUAqrgqqilCpFnX68EC53MmyoCL8JTD5IM0l5QmJKJzhpykVCh68DAAeaE45
#kbgdQj6f3VM+QmvsWhg23Sh7wUSqfMUQkS7rCCib5cotobq5HQ2qwSBCf4kodVEBY8jpAr6R4lhInuYPQRvTieePbACZSzbJmKCx
#DZlSaUO0V0Ylmpfyc90B+h1is3SpR5nM80hbF0Sc1rm8J4pgTRp/CPeMZZSYUXAq5zxv1Q0fiVD+vm5jPW1E8ohmFrd3r7gfGglg
#3meWxjqp6QWTIDjLnPEN40Ym2uCrAbsphTHF/qitDm1QnS89uIQkXDpYUZZGTzQeOm0qCMLubm7/BtRGt6Fa0x9BwTove2N4N6pr
#2B6HHS2ONYg1PXayBPp7S5mb6LRHS6O623BGCs9TSx/GJ+Bp4aptiEPQmcNloBTcteEBW63bVlD5vqpSdbjCA6g6D5zFMKmPfsjn
#+TXiY3Ppebo+kWgupJ5bJypsWveDjWvAcF2TXGSkpPwiVyNckNLrm+mavBPGwTMMmGhgibmYsLL8rk3C831LRJqAZ/yaAYeola3x
#uEbc/uArdmWaz+lIx7fLMaFquaiaIFfKCSNeogxszYYb2EcgTOBiDw7DI3/UjVn1xKxczKo/puyJKTFGhZTOVw0AEe0qWHuqzq76
#O0Yph0e4Vv87OyrXCey/t8tj+OC7e0RyN4pqYH72Q0IyQbt0rovC3VBBz/28eWhFfYZqST4YSerGVSNbzuf1tUdvmtSW/CxSFSx5
#uSGIDdn5DZP/LvuO3DtvXE1XA8MM8L9UpS9X6BMtDklfhEoqfpt2E4KUmifW7LFJ+9KafWCI9NvwWjciieOagQofCxk9WmBvX5vV
#my9ANfgNUEsDBBQAAAAIAAAAIVCBi+M97AEAAOUEAAAnAAAAYmVoYXZpb3JfcGFjay9zY3JpcHRzL2xpYi9kb29yX3R5cGVzLmpz
#jVLBbptAEL37K6ZWFC0qRXGPdtwqJUi1XBWrpsohigiGoV4Vs9ayNMYW/56FXQMxtCoHjGfezHtvZvCwZ1xAyNJMgLtyvvtr785z
#YA5jtsfU31Axno2wi7pf/HBsb+F2oDuaYsiDWEzDgEc0DRI/ohxDQVl6WX7303N9+5u7dnxvYS/Xsn5yc3MBkgxfHXvZID62gDhP
#675As1USFMjvGeNEFHtcRAacRiAfjiLnKaiglYmAi+yBii3pKB0bcH19hmAaaYAfyXbdHLybv3FIOUsVaDYqB0S5cmxkk7Dw91mN
#svQnSHKUVuqUtUe+y0VQ1Vi/UKzlJ5J2/sas60OXSh2C5zhEm6FoeU2oVndmV3wSsGopSV/Ei3R/qUI3MoYYqwnYLMl3g2ab7f/b
#8MUpadeqRVg3l/WPdYMnlYsZB6I5CmAxPH6YmDB5OtO39UxskTf0Ed1hmmnyL1WInOAw1Vn5UsoOJhS9YAHvJZkJx17mCKXWXD00
#BqJY5fHUH5Y+oWp1qlQHGsB/jaWub0batarsVoOy9nm2VfQdSeWofetjUvC/rXSJBWlmZcLAahP2gvJn3r8Ai2OUh0hIIAul6E9A
#Nt0p3kLQ/fsZNjCFwHh7689Xp3ZXNCqnVyfF2FlSafaDxVDwWD5XRl8BUEsDBBQAAAAIAAAAIVDat6XaMAIAAGMFAAAnAAAAYmVo
#YXZpb3JfcGFjay9zY3JpcHRzL2xpYi9kb29yX3R5cGVzLnRzjVRdj5pAFH33V9yazWZIKdU+Ym27VZMaN9VUmz4YwyIM66QwY4bB
#FQn/vcMMAgu26QNfM+eee+65dyDRkXEBGXwNmffbhCmJMI0Jo5BDwFkE/S8RodjjbiDex5ifMO+Pej18VmEeo7GA5Wr23VlvHjYz
#GEOfHTF19kRI2CvUdP5jNtnMlw1oxWx7LvcJdUPHJxx7QuZvhz/83CydyeNyPXM288liLeOHg0ELJDN8m00WFeLDoNYaJFQRA4lX
#oZtiPmWMI5Ee8dy3IRac0GfDhj1jIXYpZD0AjkXCKWiMFQuXi/gXEQfUUN434P7+CsHULwGOL9mbe/Bm/KpiwhnVoFEvvyVyKX1E
#+6Irtm5OS5yu+OSGCZaVKqB1xDxKhFswWM9YrOUrRnV7jFFdVBkoRQme4JsaYiw6Ikwo+lspkZpOjPhKkJYgg1a1CtTV9SL9aQvT
#rIZxU0Zh0oSFSdSxQz23u4Yd1fj825LWLCpfNIGnEtXUY9gqnl0BCRgHVCZKgQWwfTc0YbgzlIIrBRMHzKv8/vVAFdkVK8rgbJe7
#8qalnU1IO4spvJWJTLh0di6QK9EAJACkM8pRUy9WOXBFb3VYuVAB/ssTFV/5eS0RSoesYxIfdOJSSN7TVzlfGvbXhi5wiipr7Pq3
#Y0Krx/pgNlocshcsH+POXBgWx37iYYRcySL1fwK0b5r5Edzm52fYgw2u0TwVT3dZ3TDi5/ZdpvM1OpWb3cX01uIlfyrq/wNQSwME
#FAAAAAgAAAAhUIz76j+DAAAArAAAAB0AAABiZWhhdmlvcl9wYWNrL3NjcmlwdHMvbWFpbi5qc12MQQrCMBBF9znF0FW6SQ9QFBe6
#c+cBpEmmEmkyMhMrUnp3h4Iu/PA3j/9fyg/iCgu8iKcIK4xMGZpDTgUDD2PtBHlGbnqTvlPGW5KKfCTiy7uE38t1U/JdVHwV5e4u
#etvETk3IpxlLFbeRMw3RydNL4OTR2hZ2e1gMaP79tu3Nqv0AUEsDBBQAAAAIAAAAIVDsQX6HggAAAKsAAAAdAAAAYmVoYXZpb3Jf
#cGFjay9zY3JpcHRzL21haW4udHNljDEOwjAMRfecwuqULukBKhADbGwcADWJi4yaGNmhCFW9O1ElWBj+8vTfo/RgKbDAi2WKsMIo
#nKA5JMoYZBhLpygzStMb+l4Fb6QF5cgsl3cOP8t1E/kuVnzVyt1dq2a2sqsplNOMuajbyJmH6PTpNQh5tLaF3R4WA3952/ZmrfsA
#UEsDBBQAAAAIAAAAIVC2CvsNMQAAADUAAAAMAAAAcHJvamVjdC5qc29uq+ZSUFAqqSxIVbJSUEpMScnPU9IBCeUl5oKFHH38rBxL
#S/Jd8vOLnHPyi1OLlLhqAVBLAQIUAxQAAAAIAAAAIVD6JRbf+AAAAGcBAAAMAAAAAAAAAAAAAACkAQAAAABDSEFOR0VMT0cubWRQ
#SwECFAMUAAAACAAAACFQS3/cIzAGAAAFDgAADgAAAAAAAAAAAAAApAEiAQAAREVTQ1JJUFRJT04ubWRQSwECFAMUAAAACAAAACFQ
#iw9kSqkBAAAZAwAACQAAAAAAAAAAAAAApAF+BwAAUkVBRE1FLm1kUEsBAhQDFAAAAAgAAAAhUGHBxcSKAQAAHAMAABsAAAAAAAAA
#AAAAAKQBTgkAAGJlaGF2aW9yX3BhY2svbWFuaWZlc3QuanNvblBLAQIUAxQAAAAIAAAAIVDnf4CpNgIAAHMEAAAjAAAAAAAAAAAA
#AACkARELAABiZWhhdmlvcl9wYWNrL3NjcmlwdHMvbGliL1JFQURNRS5tZFBLAQIUAxQAAAAIAAAAIVAMpDKihAIAAMEGAAAmAAAA
#AAAAAAAAAACkAYgNAABiZWhhdmlvcl9wYWNrL3NjcmlwdHMvbGliL2Rvb3Jfc3luYy5qc1BLAQIUAxQAAAAIAAAAIVCbCc1VigIA
#ACsGAAAmAAAAAAAAAAAAAACkAVAQAABiZWhhdmlvcl9wYWNrL3NjcmlwdHMvbGliL2Rvb3Jfc3luYy50c1BLAQIUAxQAAAAIAAAA
#IVAzuZscwgIAAAcIAAAnAAAAAAAAAAAAAACkAR4TAABiZWhhdmlvcl9wYWNrL3NjcmlwdHMvbGliL2Rvb3JfdGltZXIuanNQSwEC
#FAMUAAAACAAAACFQvmDF7hkDAABmCAAAJwAAAAAAAAAAAAAApAElFgAAYmVoYXZpb3JfcGFjay9zY3JpcHRzL2xpYi9kb29yX3Rp
#bWVyLnRzUEsBAhQDFAAAAAgAAAAhUIGL4z3sAQAA5QQAACcAAAAAAAAAAAAAAKQBgxkAAGJlaGF2aW9yX3BhY2svc2NyaXB0cy9s
#aWIvZG9vcl90eXBlcy5qc1BLAQIUAxQAAAAIAAAAIVDat6XaMAIAAGMFAAAnAAAAAAAAAAAAAACkAbQbAABiZWhhdmlvcl9wYWNr
#L3NjcmlwdHMvbGliL2Rvb3JfdHlwZXMudHNQSwECFAMUAAAACAAAACFQjPvqP4MAAACsAAAAHQAAAAAAAAAAAAAApAEpHgAAYmVo
#YXZpb3JfcGFjay9zY3JpcHRzL21haW4uanNQSwECFAMUAAAACAAAACFQ7EF+h4IAAACrAAAAHQAAAAAAAAAAAAAApAHnHgAAYmVo
#YXZpb3JfcGFjay9zY3JpcHRzL21haW4udHNQSwECFAMUAAAACAAAACFQtgr7DTEAAAA1AAAADAAAAAAAAAAAAAAApAGkHwAAcHJv
#amVjdC5qc29uUEsFBgAAAAAOAA4AEwQAAP8fAAAAAA==
#--- ALN PAYLOAD END ---
