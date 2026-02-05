let count = 0;
let isAuthenticated = false;

while (count < 3) {
    let userName = prompt(`Tên đăng nhập:`);
    let passWord = prompt(`Mật khẩu:`);
    if (userName === "admin" && passWord === "12345") {
        alert("Đăng nhập thành công!");
        isAuthenticated = true;
        break;
    }
    else {
        count++;
        if (userName !== "admin" && passWord !== "12345") {
            alert(`Sai cả tài khoản và mật khẩu - Còn ${3 - count} lượt`);
        }
        else if (userName !== "admin") {
            alert(`Sai tài khoản - Còn ${3 - count} lượt `);
        }
        else {
            alert(`Sai mật khẩu - Còn ${3 - count} lượt `);
        }
    }
}
if (isAuthenticated === false) {
    alert("Tài khoản đã bị khóa!");
}
else {
    let libraries = ["Toán", "Văn", "Anh"];
    let choice;
    do {
          choice = +prompt(`
            --- HỆ THỐNG QUẢN TRỊ THƯ VIỆN 4.0 ---
                1. Nhập thêm lô sách mới
                2. Hiển thị danh sách sách
                3. Tìm kiếm sách
                4. Cập nhật tên sách
                5. Đảo ngược thứ tự kệ sách
                6. Nhập kho từ nguồn khác
                7. Thoát chương trình
                Vui lòng chọn (1-7):
            `)
        switch (choice) {
            case 1:
                let input = prompt("Nhập danh sách tên sách (cách nhau bởi dấu phẩy):");
                if (input) {
                    let newBook = input.split(","); // chuỗi -> mảng
                    let count = 0;
                    for (let i = 0; i < newBook.length; i++) {
                        let bookName = newBook[i].trim();
                        if (bookName !== "") {
                            libraries.push(bookName);
                            count++;
                        }
                    }
                    alert(`Đã thêm thành công ${count} cuốn sách mới.`);
                }
                break;

            case 2:
                console.log("--- DANH SÁCH SÁCH HIỆN CÓ ---");
                if (libraries.length === 0) {
                    console.log("Thư viện trống.");
                } else {
                    let list = 1;
                    for (let book of libraries) {
                        console.log(`${list}. ${book}`);
                        list++;
                    }
                }
                alert("Danh sách đã được in ra console (F12).");
                break;

            case 3:
                let findBook = prompt("Nhập tên cuốn sách cần tìm:");
                if (libraries.includes(findBook)) {
                    let index = libraries.indexOf(findBook);
                    alert(
                        `Sách "${findBook}" được tìm thấy tại vị trí số ${index} trong mảng.`,
                    );
                } else {
                    alert(`Không tìm thấy sách "${findBook}" trong kho.`);
                }
                break;

            case 4:
                let bookOld = prompt("Nhập tên sách cần sửa:");
                let indexFound = libraries.indexOf(bookOld);

                if (indexFound !== -1) {
                    let bookNew = prompt(`Tìm thấy sách "${bookOld}". Nhập tên mới:`);
                    if (bookNew) {
                        libraries[indexFound] = bookNew;
                        alert("Cập nhật thành công!");
                    }
                } else {
                    alert("Sách không tồn tại để sửa.");
                }
                break;

            case 5:
                libraries.reverse();
                console.log("--- KỆ SÁCH SAU KHI ĐẢO NGƯỢC ---");
                for (let index in libraries) {
                    console.log(`Vị trí index [${index}]: ${libraries[index]}`);
                }
                alert("Thứ tự trên kệ đã thay đổi. Kiểm tra console.");
                break;

            case 6:
                let moreLibrary = ["Sách Kỹ Năng", "Truyện Tranh"];
                libraries = libraries.concat(moreLibrary);
                alert("Đã gộp kho sách từ chi nhánh khác thành công.");
                break;

            case 7:
                alert("Hẹn gặp lại!");
                break;

            default:
                alert("Lựa chọn không hợp lệ!");
                break;
        }
    } while (choice !== 7);
}

