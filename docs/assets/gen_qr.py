# -*- coding: utf-8 -*-
"""生成公众号文末二维码引导图（本地生成，无外部请求）"""
import qrcode
from qrcode.constants import ERROR_CORRECT_H
from PIL import Image, ImageDraw, ImageFont

URL = "https://daily-fortune-84412.app.workbuddy.host/?sharecode=LZZVXTELH6"
OUT = r"D:\GitPJ\mystic-destiny-lite\fortune-qr.png"

# 二维码：白底深紫模块，高容错率（便于微信长按识别）
qr = qrcode.QRCode(error_correction=ERROR_CORRECT_H, box_size=12, border=2)
qr.add_data(URL)
qr.make(fit=True)
qimg = qr.make_image(fill_color="#1A1033", back_color="white").convert("RGB")

W, H = 750, 1000
canvas = Image.new("RGB", (W, H), "#1A1033")
d = ImageDraw.Draw(canvas)

def font(size, bold=False):
    path = "C:/Windows/Fonts/msyhbd.ttc" if bold else "C:/Windows/Fonts/msyh.ttc"
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()

# 顶部标题
d.text((W // 2, 75), "★  每 日 运 势  ★", font=font(42, True), fill="#f8dc4a", anchor="mm")
d.text((W // 2, 145), "长按识别下方二维码", font=font(27), fill="#a89bc4", anchor="mm")
d.text((W // 2, 192), "测测你的专属运势", font=font(27), fill="#a89bc4", anchor="mm")

# 白色圆角卡片承载二维码（保证静区与对比度）
qsize = 520
qimg = qimg.resize((qsize, qsize), Image.NEAREST)
pad = 26
cx = (W - qsize) // 2 - pad
cy = 250
d.rounded_rectangle([cx, cy, cx + qsize + 2 * pad, cy + qsize + 2 * pad],
                    radius=24, fill="white")
canvas.paste(qimg, ((W - qsize) // 2, cy + pad))

# 底部说明
d.text((W // 2, H - 115), "五行 · 塔罗 · 星座 · 专属命盘",
       font=font(25, True), fill="#f8dc4a", anchor="mm")
d.text((W // 2, H - 62), "—— 仅供娱乐 ——", font=font(21), fill="#a89bc4", anchor="mm")

canvas.save(OUT, "PNG")
print("已生成:", OUT, canvas.size)
