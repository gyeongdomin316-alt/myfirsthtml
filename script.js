// 페이지 이동을 위한 함수 정의
function navigateToPage(url) {
    window.location.href = url;
}

// 회원가입 폼 처리 및 LocalStorage에 데이터 저장 함수
function handleSignup(event) {
    event.preventDefault(); // 기본 폼 제출 동작(새로고침) 방지

    // 요소에서 값 가져오기
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // 비밀번호 일치 확인
    if (password !== confirmPassword) {
        alert("비밀번호가 일치하지 않습니다.");
        return false;
    }

    // 저장할 데이터 객체 생성
    const userData = {
        name: name,
        email: email,
        password: password
    };

    // LocalStorage에 데이터 저장 ('user'라는 키로 저장)
    localStorage.setItem('user', JSON.stringify(userData));

    alert("회원가입이 완료되었습니다! 로그인 페이지로 이동합니다.");

    // 로그인 페이지로 이동
    navigateToPage('login.html');

    return false;
}

// 로그인 폼 처리 및 확인
function handleLogin(event) {
    event.preventDefault(); // 기본 폼 제출 동작(새로고침) 방지

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // LocalStorage에서 사용자 정보 불러오기
    const userStr = localStorage.getItem('user');
    
    if (!userStr) {
        alert("가입된 회원 정보가 존재하지 않습니다. 먼저 회원가입을 진행해주세요.");
        return false;
    }

    const userData = JSON.parse(userStr);

    // 이메일과 비밀번호 검증
    if (userData.email === email && userData.password === password) {
        navigateToPage('success.html');
    } else {
        alert("이메일이나 비밀번호가 일치하지 않습니다.");
    }
    
    return false;
}
