let name = ['Iphone 15', 'Samsung S23', 'Oppo Reno', 'Xiaomi 13', 'Nokia C20']
let prices = [1200, 900, 450, 600, 800]
let stocks = [10, 5, 0, 8, 15]

let choice;
do {
    choice = prompt(
        "Nhập các lựa chọn\n" +
        "1. Lọc danh mục sản phẩm cao cấp\n" +
        "2. Kiểm định trạng thái dữ liệu\n" +
        "3. Phân tích giá trị vốn hóa\n" +
        "5. Truy vấn sản phẩm theo từ khóa\n" +
        "6. Báo cáo tình trạng tồn kho\n" +
        "7. Thoát chương trình\n" +
        "Vui lòng nhập lựa chọn của bạn (1-7):"
    );
    switch (choice) {
        case "1":
            filterPremiumProducts();
            break;

        case "2":
            checkDataStatus();
            break;

        case "3":
            calculateTotalValue();
            break;

        case "4":
            applyDiscount();
            break;

        case "5":
            searchProduct();
            break;

        case "6":
            stockReport();
            break;

        case "7":
            console.log("Hẹn gặp lại!");
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
    }
} while (choice != 7);

function filterPremiumProducts() {
    let result = name.filter((value, index) => prices[index] > 500);

    alert("Danh sách sản phẩm cao cấp (>500):\n" + result.join(", "));
}

function checkDataStatus() {
    let hasOutOfStock = stocks.some(stock => stock === 0);
    let allAbove100 = prices.every(price => price > 100);

    let message =
        "Kết quả kiểm định:" +
        "\n- Có sản phẩm hết hàng: " + (hasOutOfStock ? "Có" : "Không") +
        "\n- Tất cả sản phẩm giá > 100: " + (allAbove100 ? "Đúng" : "Sai");

    alert(message);
}

function calculateTotalValue() {
    let total = prices.reduce((acc, currentValue, index) => {
        return acc + (currentValue * stocks[index]);
    }, 0);

    alert("Tổng giá trị tài sản hiện có trong kho: " + total + " USD");
}

function applyDiscount() {
    prices = prices.map(price => price * 0.9);

    alert("Đã cập nhập giảm giá 10% cho toàn bộ sản phẩm!");
}

function searchProduct() {
    let keyword = prompt("Nhập từ khóa tìm kiếm:").toLowerCase();

    let results = name
        .map((value, index) => ({
            name: value,
            price: prices[index],
            stock: stocks[index]
        }))
        .filter(value => value.name.toLowerCase().includes(keyword));

    if (results.length === 0) {
        alert("Không tìm thấy sản phẩm phù hợp.");
    } else {
        let message = "Kết quả tìm kiếm:\n";
        results.forEach(value => {
            message += `${value.name} - Giá: ${value.price} - Kho: ${value.stock}\n`;
        });
        alert(message);
    }
}

function stockReport() {

    let statusList = stocks.map(stock =>
        stock > 0 ? "Còn hàng" : "Hết hàng"
    );

    let message = "Báo cáo tồn kho:\n";

    name.forEach((value, index) => {
        message += `${value}:  ${statusList[index]} (${stocks[index]})\n`;
    });

    alert(message);
}