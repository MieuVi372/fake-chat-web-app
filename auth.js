/**
 * CẤU HÌNH SUPABASE
 * BẠN CẦN THAY THẾ 2 BIẾN NÀY BẰNG THÔNG TIN PROJECT SUPABASE CỦA BẠN
 * Lấy tại: Supabase Dashboard -> Project Settings -> API
 */
const SUPABASE_URL = 'THAY_BANG_URL_CUA_BAN';
const SUPABASE_ANON_KEY = 'THAY_BANG_ANON_KEY_CUA_BAN';

// Khởi tạo Supabase Client từ CDN
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// DOM Elements cho Auth
const authContainer = document.getElementById('auth-container');
const chatContainer = document.getElementById('chat-container');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const googleLoginBtn = document.getElementById('google-login-btn');
const logoutBtn = document.getElementById('logout-btn');
const togglePasswordBtn = document.getElementById('toggle-password');

// Ẩn/Hiện mật khẩu
togglePasswordBtn.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        togglePasswordBtn.textContent = 'Ẩn';
    } else {
        passwordInput.type = 'password';
        togglePasswordBtn.textContent = 'Hiện';
    }
});

/**
 * Hàm chuyển đổi giao diện sang Chat khi đã đăng nhập
 */
function showChatInterface() {
    authContainer.classList.add('hidden');
    chatContainer.classList.remove('hidden');
}

/**
 * Hàm chuyển đổi giao diện về form Login khi đăng xuất
 */
function showAuthInterface() {
    authContainer.classList.remove('hidden');
    chatContainer.classList.add('hidden');
    emailInput.value = '';
    passwordInput.value = '';
}

/**
 * Kiểm tra Session hiện tại khi load trang
 */
async function checkSession() {
    // Lấy thông tin session hiện tại
    const { data, error } = await supabase.auth.getSession();
    
    if (data.session) {
        // Đã đăng nhập trước đó
        showChatInterface();
    } else {
        // Chưa đăng nhập
        showAuthInterface();
    }
}

// Chạy kiểm tra session ngay khi nạp file
checkSession();

/**
 * Đăng ký (Sign Up) bằng Email & Password
 */
registerBtn.addEventListener('click', async () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        alert("Vui lòng nhập đầy đủ Email và Mật khẩu!");
        return;
    }

    // Hiển thị loading (đổi chữ nút)
    const originalText = registerBtn.textContent;
    registerBtn.textContent = "Đang xử lý...";
    registerBtn.disabled = true;

    // Gọi API Supabase
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
    });

    registerBtn.disabled = false;
    registerBtn.textContent = originalText;

    if (error) {
        alert("Lỗi đăng ký: " + error.message);
    } else {
        alert("Đăng ký thành công! Vui lòng đăng nhập lại (hoặc kiểm tra email xác thực nếu Supabase yêu cầu).");
    }
});

/**
 * Đăng nhập (Sign In) bằng Email & Password
 */
loginBtn.addEventListener('click', async () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        alert("Vui lòng nhập đầy đủ Email và Mật khẩu!");
        return;
    }

    const originalText = loginBtn.textContent;
    loginBtn.textContent = "Đang đăng nhập...";
    loginBtn.disabled = true;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });

    loginBtn.disabled = false;
    loginBtn.textContent = originalText;

    if (error) {
        alert("Sai email hoặc mật khẩu!");
    } else {
        // Chuyển sang màn hình chat
        showChatInterface();
    }
});

/**
 * Đăng nhập bằng Google OAuth
 */
googleLoginBtn.addEventListener('click', async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        // Tùy chọn: Chuyển hướng về trang hiện tại sau khi đăng nhập thành công
        // options: { redirectTo: window.location.origin }
    });

    if (error) {
        alert("Lỗi đăng nhập Google: " + error.message);
    }
    // Trình duyệt sẽ tự động chuyển hướng (Redirect) tới trang đăng nhập của Google
});

/**
 * Đăng xuất
 */
logoutBtn.addEventListener('click', async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
        alert("Lỗi đăng xuất: " + error.message);
    } else {
        showAuthInterface();
    }
});
