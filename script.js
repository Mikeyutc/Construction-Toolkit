
function calculate() {

    // Lấy dữ liệu từ các ô nhập
    let length = Number(document.getElementById("length").value);
    let width = Number(document.getElementById("width").value);
    let height = Number(document.getElementById("height").value);

    // Kiểm tra dữ liệu
    if (
        document.getElementById("length").value === "" ||
        document.getElementById("width").value === "" ||
        document.getElementById("height").value === ""
    ) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (length <= 0 || width <= 0 || height <= 0) {
        alert("Các kích thước phải lớn hơn 0!");
        return;
    }

    // Thực hiện tính toán
    let area = length * width;
    let volume = length * width * height;

    // Hiển thị kết quả
    document.getElementById("result").innerHTML =
        "<strong>Kết quả tính toán:</strong><br>" +
        "Diện tích: " + area.toFixed(2) + " m²<br>" +
        "Thể tích: " + volume.toFixed(3) + " m³";
}

// Làm mới dữ liệu
function resetForm() {

    document.getElementById("length").value = "";
    document.getElementById("width").value = "";
    document.getElementById("height").value = "";

    document.getElementById("result").innerHTML =
        "Kết quả sẽ hiển thị tại đây.";
}
function calculateConcrete() {
    let volume = Number(document.getElementById("concreteVolume").value);
    let density = Number(document.getElementById("concreteDensity").value);

    if (volume <= 0 || density <= 0 ||
        document.getElementById("concreteVolume").value === "" ||
        document.getElementById("concreteDensity").value === "") {

        document.getElementById("concreteResult").innerHTML =
            "Vui lòng nhập số liệu hợp lệ!";
        return;
    }

    let mass = volume * density;

    document.getElementById("concreteResult").innerHTML =
        "Khối lượng bê tông: " + mass.toFixed(2) + " kg";
}
function calculateSteel() {
    let diameter = Number(document.getElementById("steelDiameter").value);
    let length = Number(document.getElementById("steelLength").value);
    let quantity = Number(document.getElementById("steelQuantity").value);

    if (diameter <= 0 || length <= 0 || quantity <= 0 ||
        document.getElementById("steelDiameter").value === "" ||
        document.getElementById("steelLength").value === "" ||
        document.getElementById("steelQuantity").value === "") {

        document.getElementById("steelResult").innerHTML =
            "Vui lòng nhập số liệu hợp lệ!";
        return;
    }

    let mass = (diameter * diameter / 162) * length * quantity;

    document.getElementById("steelResult").innerHTML =
        "Khối lượng thép: " + mass.toFixed(2) + " kg";
}
function calculateCost() {
    let total = 0;
    let details = "";
    let count = 0;

    for (let i = 1; i <= 3; i++) {
        let name = document.getElementById("material" + i).value;
        let quantityInput = document.getElementById("quantity" + i).value;
        let priceInput = document.getElementById("price" + i).value;

        if (name === "" && quantityInput === "" && priceInput === "") {
            continue;
        }

        let quantity = Number(quantityInput);
        let price = Number(priceInput);

        if (name.trim() === "" || quantityInput === "" ||
            priceInput === "" || quantity <= 0 || price <= 0) {

            document.getElementById("costResult").innerHTML =
                "Vui lòng kiểm tra lại thông tin vật liệu!";
            return;
        }

        let cost = quantity * price;
        total += cost;
        count++;

        details += name + ": " +
            cost.toLocaleString("vi-VN") + " VNĐ<br>";
    }

    if (count === 0) {
        document.getElementById("costResult").innerHTML =
            "Vui lòng nhập ít nhất một loại vật liệu!";
        return;
    }

    document.getElementById("costResult").innerHTML =
        details +
        "<hr><strong>Tổng chi phí: " +
        total.toLocaleString("vi-VN") + " VNĐ</strong>";
}
function generateReport() {
    let project = document.getElementById("projectName").value.trim();

    if (project === "") {
        document.getElementById("reportResult").innerHTML =
            "Vui lòng nhập tên công trình!";
        return;
    }

    let report = "<h3>BÁO CÁO KẾT QUẢ TÍNH TOÁN</h3>";
    report += "<p><strong>Công trình:</strong> " + project + "</p>";
    report += "<hr>";

    // 1. Diện tích và thể tích
    let length = document.getElementById("length").value;
    let width = document.getElementById("width").value;
    let height = document.getElementById("height").value;

    if (length !== "" || width !== "" || height !== "") {
        if (Number(length) <= 0 || Number(width) <= 0 ||
            Number(height) <= 0 || length === "" ||
            width === "" || height === "") {
            document.getElementById("reportResult").innerHTML =
                "Vui lòng kiểm tra lại số liệu diện tích và thể tích!";
            return;
        }

        report += "<p><strong>Diện tích:</strong> " +
            (Number(length) * Number(width)).toFixed(2) + " m²</p>";

        report += "<p><strong>Thể tích:</strong> " +
            (Number(length) * Number(width) * Number(height)).toFixed(3) +
            " m³</p>";
    }

    // 2. Khối lượng bê tông
    let volume = document.getElementById("concreteVolume").value;
    let density = document.getElementById("concreteDensity").value;

    if (volume !== "" || density !== "") {
        if (Number(volume) <= 0 || Number(density) <= 0 ||
            volume === "" || density === "") {
            document.getElementById("reportResult").innerHTML =
                "Vui lòng kiểm tra lại số liệu bê tông!";
            return;
        }

        let concreteMass = Number(volume) * Number(density);

        report += "<p><strong>Khối lượng bê tông:</strong> " +
            concreteMass.toFixed(2) + " kg</p>";
    }

    // 3. Khối lượng thép
    let diameter = document.getElementById("steelDiameter").value;
    let steelLength = document.getElementById("steelLength").value;
    let quantity = document.getElementById("steelQuantity").value;

    if (diameter !== "" || steelLength !== "" || quantity !== "") {
        if (Number(diameter) <= 0 || Number(steelLength) <= 0 ||
            Number(quantity) <= 0 || diameter === "" ||
            steelLength === "" || quantity === "") {
            document.getElementById("reportResult").innerHTML =
                "Vui lòng kiểm tra lại số liệu thép!";
            return;
        }

        let steelMass = (Number(diameter) ** 2 / 162) *
            Number(steelLength) * Number(quantity);

        report += "<p><strong>Khối lượng thép:</strong> " +
            steelMass.toFixed(2) + " kg</p>";
    }

    // 4. Chi phí vật liệu
    let totalCost = 0;
    let hasMaterial = false;

    for (let i = 1; i <= 3; i++) {
        let name = document.getElementById("material" + i).value;
        let q = document.getElementById("quantity" + i).value;
        let p = document.getElementById("price" + i).value;

        if (name !== "" || q !== "" || p !== "") {
            if (name.trim() === "" || q === "" || p === "" ||
                Number(q) <= 0 || Number(p) <= 0) {
                document.getElementById("reportResult").innerHTML =
                    "Vui lòng kiểm tra lại thông tin vật liệu!";
                return;
            }

            let cost = Number(q) * Number(p);
            totalCost += cost;
            hasMaterial = true;

            report += "<p>" + name + ": " +
                cost.toLocaleString("vi-VN") + " VNĐ</p>";
        }
    }

    if (hasMaterial) {
        report += "<p><strong>Tổng chi phí vật liệu:</strong> " +
            totalCost.toLocaleString("vi-VN") + " VNĐ</p>";
    }

    report += "<hr><p><em>Báo cáo được tạo từ Construction ToolKit.</em></p>";

    document.getElementById("reportResult").innerHTML = report;
}

function printReport() {
    let report = document.getElementById("reportResult").innerHTML;

    if (report.includes("Báo cáo sẽ hiển thị tại đây")) {
        alert("Vui lòng tổng hợp báo cáo trước!");
        return;
    }

    window.print();
}