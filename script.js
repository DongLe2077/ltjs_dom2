const hienThi = document.getElementById("display");
let giaTriHienTai = "0";

const them = (giatri) => {
  if (giaTriHienTai === "0" && giatri !== ".") {
    giaTriHienTai = giatri;
  } else {
    giaTriHienTai += giatri;
  }
  hienThi.textContent = giaTriHienTai;
};

const xoaToanBo = () => {
  giaTriHienTai = "0";
  hienThi.textContent = giaTriHienTai;
};

const xoaCuoi = () => {
  if (giaTriHienTai.length > 1) {
    giaTriHienTai = giaTriHienTai.slice(0, -1);
  } else {
    giaTriHienTai = "0";
  }
  hienThi.textContent = giaTriHienTai;
};

const tinhToan = () => {
  try {
    const bieuThuc = giaTriHienTai.replace(/×/g, "*").replace(/÷/g, "/");
    const ketQua = eval(bieuThuc);
    giaTriHienTai = ketQua.toString();
    hienThi.textContent = giaTriHienTai;
  } catch {
    hienThi.textContent = "Lỗi";
    giaTriHienTai = "0";
  }
};
