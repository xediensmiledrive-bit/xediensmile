#!/bin/bash
# Xuất cả 10 phong cách từ 1 kịch bản. Dùng: ./xuat-ca-bo.sh <kich-ban.json> [tham số thêm cho dung.mjs]
cd "$(dirname "$0")"; KB="$1"; shift
DS="01-phim-tu-lieu 02-bang-trang 03-do-hoa-chuyen-dong 04-giay-cat 05-ban-ve-ky-thuat 06-tro-choi-dien-tu 07-mo-hinh-3d 08-du-lieu-ban-do 09-giao-dien-ung-dung 10-chu-dong-ap-phich"
SONG=${SONG:-3}
printf "%s\n" $DS | xargs -P "$SONG" -I{} node dung.mjs "$KB" --pc {} "$@"
