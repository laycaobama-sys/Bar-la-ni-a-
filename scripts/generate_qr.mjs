import QRCode from "qrcode";

const target = "https://www.just-eat.es/restaurants-la-nina-bar-tapas-alcala-de-henares/menu";
const output = "/home/ubuntu/webdev-static-assets/carta-la-nina-qr-print.png";

await QRCode.toFile(output, target, {
  width: 900,
  margin: 2,
  color: { dark: "#241E22", light: "#F4EFE5" },
});

console.log(output);
