// ==========================================
// 1. Hàm gốc cần kiểm thử
// ==========================================
function verifyBooking(user, flight) {
    // 1. Check login
    if (!user.isLoggedIn) {
        return "Từ chối: Vui lòng đăng nhập để tiếp tục";
    }

    // 2. Check passport
    if (!user.hasValidPassport) {
        return "Từ chối: Hộ chiếu không hợp lệ hoặc hết hạn";
    }

    // 3. Check age
    if (user.age < 18) {
        return "Từ chối: Khách hàng chưa đủ 18 tuổi";
    }

    // 4. Check available seats
    if (flight.availableSeats <= 0) {
        return "Từ chối: Chuyến bay đã hết chỗ";
    }

    // 5. Check balance
    if (user.accountBalance < flight.price) {
        return "Từ chối: Số dư không đủ";
    }

    // SUCCESS CASE
    return "Thành công: Đặt vé hợp lệ";
}

// ==========================================
// 2. Cấu hình Mock Data & Kịch bản Test
// ==========================================
const flightDefault = { price: 2500000, availableSeats: 5 };
const flightSoldOut = { price: 2500000, availableSeats: 0 };

const testSuite = [
    {
        id: "TC1",
        description: "Chặn chưa đăng nhập",
        user: { isLoggedIn: false },
        flight: flightDefault
    },
    {
        id: "TC2",
        description: "Chặn hộ chiếu không hợp lệ",
        user: { isLoggedIn: true, hasValidPassport: false },
        flight: flightDefault
    },
    {
        id: "TC3",
        description: "Chặn chưa đủ tuổi (dưới 18)",
        user: { isLoggedIn: true, hasValidPassport: true, age: 17 },
        flight: flightDefault
    },
    {
        id: "TC4",
        description: "Chặn chuyến bay hết ghế trống",
        user: { isLoggedIn: true, hasValidPassport: true, age: 20 },
        flight: flightSoldOut
    },
    {
        id: "TC5",
        description: "Chặn tài khoản không đủ tiền",
        user: { isLoggedIn: true, hasValidPassport: true, age: 20, accountBalance: 1500000 },
        flight: flightDefault
    },
    {
        id: "TC6",
        description: "Đặt vé thành công (Hợp lệ hoàn toàn)",
        user: { isLoggedIn: true, hasValidPassport: true, age: 25, accountBalance: 5000000 },
        flight: flightDefault
    }
];

// ==========================================
// 3. Thực thi tự động và in kết quả log
// ==========================================
console.log("==================================================");
console.log("      BẮT ĐẦU CHẠY THỬ LOG KIỂM THỬ (TEST)        ");
console.log("==================================================");

testSuite.forEach((tc, index) => {
    const actualResult = verifyBooking(tc.user, tc.flight);
    console.log(`${index + 1}. [${tc.id}] - ${tc.description}`);
    console.log(`   -> Kết quả trả về: "${actualResult}"\n`);
});

console.log("==================================================");
console.log("               KIỂM THỬ HOÀN THÀNH                ");
console.log("==================================================");