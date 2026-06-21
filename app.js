// 2026년 6월 서울 날씨 데이터셋 (사전 정의)
const weatherDatabase = {
    "2026-06-01": { temp: 22, status: "맑음", icon: "sunny", pop: "0%", dust: "좋음" },
    "2026-06-02": { temp: 23, status: "맑음", icon: "sunny", pop: "10%", dust: "보통" },
    "2026-06-03": { temp: 24, status: "구름많음", icon: "cloudy", pop: "20%", dust: "보통" },
    "2026-06-04": { temp: 21, status: "비", icon: "rainy", pop: "80%", dust: "좋음" },
    "2026-06-05": { temp: 20, status: "흐림", icon: "cloudy", pop: "30%", dust: "보통" },
    "2026-06-06": { temp: 22, status: "맑음", icon: "sunny", pop: "10%", dust: "보통" },
    "2026-06-07": { temp: 23, status: "맑음", icon: "sunny", pop: "0%", dust: "좋음" },
    "2026-06-08": { temp: 25, status: "맑음", icon: "sunny", pop: "0%", dust: "좋음" },
    "2026-06-09": { temp: 26, status: "구름많음", icon: "cloudy", pop: "20%", dust: "나쁨" },
    "2026-06-10": { temp: 27, status: "맑음", icon: "sunny", pop: "10%", dust: "보통" },
    "2026-06-11": { temp: 28, status: "맑음", icon: "sunny", pop: "0%", dust: "나쁨" },
    "2026-06-12": { temp: 24, status: "소나기", icon: "rainy", pop: "60%", dust: "좋음" },
    "2026-06-13": { temp: 22, status: "바람", icon: "windy", pop: "20%", dust: "좋음" },
    "2026-06-14": { temp: 24, status: "구름많음", icon: "cloudy", pop: "30%", dust: "보통" },
    "2026-06-15": { temp: 25, status: "맑음", icon: "sunny", pop: "10%", dust: "좋음" },
    "2026-06-16": { temp: 26, status: "맑음", icon: "sunny", pop: "0%", dust: "보통" },
    "2026-06-17": { temp: 28, status: "맑음", icon: "sunny", pop: "0%", dust: "보통" },
    "2026-06-18": { temp: 29, status: "구름많음", icon: "cloudy", pop: "30%", dust: "나쁨" },
    "2026-06-19": { temp: 30, status: "맑음", icon: "sunny", pop: "10%", dust: "보통" },
    "2026-06-20": { temp: 28, status: "흐림", icon: "cloudy", pop: "40%", dust: "보통" },
    "2026-06-21": { temp: 26, status: "비", icon: "rainy", pop: "90%", dust: "좋음" }, // 오늘 날씨
    "2026-06-22": { temp: 25, status: "비", icon: "rainy", pop: "70%", dust: "좋음" },
    "2026-06-23": { temp: 24, status: "구름많음", icon: "cloudy", pop: "20%", dust: "보통" },
    "2026-06-24": { temp: 26, status: "맑음", icon: "sunny", pop: "10%", dust: "좋음" },
    "2026-06-25": { temp: 28, status: "맑음", icon: "sunny", pop: "0%", dust: "보통" },
    "2026-06-26": { temp: 29, status: "맑음", icon: "sunny", pop: "0%", dust: "나쁨" },
    "2026-06-27": { temp: 30, status: "구름많음", icon: "cloudy", pop: "30%", dust: "보통" },
    "2026-06-28": { temp: 27, status: "소나기", icon: "rainy", pop: "50%", dust: "좋음" },
    "2026-06-29": { temp: 26, status: "흐림", icon: "cloudy", pop: "30%", dust: "보통" },
    "2026-06-30": { temp: 28, status: "맑음", icon: "sunny", pop: "10%", dust: "좋음" }
};
// SVG 애니메이션 아이콘 템플릿
const weatherIcons = {
    sunny: `
        <svg class="weather-icon-svg" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4" fill="rgba(245, 158, 11, 0.15)"></circle>
            <path class="animate-spin-slow" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
        </svg>
    `,
    cloudy: `
        <svg class="weather-icon-svg" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path class="animate-cloud-float" fill="rgba(148, 163, 184, 0.15)" d="M12 18H18.5a3.5 3.5 0 0 0 0-7H18a5.5 5.5 0 0 0-10.5-2A5 5 0 0 0 3 13.5A4.5 4.5 0 0 0 7.5 18H12Z"></path>
        </svg>
    `,
    rainy: `
        <svg class="weather-icon-svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path class="animate-cloud-float" fill="rgba(56, 189, 248, 0.1)" stroke="#94a3b8" d="M17 18a5 5 0 0 0 1-9.9 7 7 0 1 0-14 1.8 5 5 0 0 0 2 9.1"></path>
            <path class="animate-rain-drip" stroke-dasharray="4 4" d="M8 18v4M12 18v4M16 18v4"></path>
        </svg>
    `,
    windy: `
        <svg class="weather-icon-svg" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path class="animate-wind-flow" d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"></path>
            <path class="animate-wind-flow" style="animation-delay: -0.8s" d="M9.6 4.6A2 2 0 1 1 11 8H2"></path>
            <path class="animate-wind-flow" style="animation-delay: -0.4s" d="M12.6 19.4A2 2 0 1 0 14 16H2"></path>
        </svg>
    `
};
// DOM 요소 선택
const searchForm = document.getElementById("search-form");
const dateInput = document.getElementById("date-input");
const errorMessage = document.getElementById("error-message");
const errorText = document.getElementById("error-text");
const placeholderCard = document.getElementById("placeholder-card");
const weatherCard = document.getElementById("weather-card");
const resultDate = document.getElementById("result-date");
const resultTemp = document.getElementById("result-temp");
const resultStatus = document.getElementById("result-status");
const weatherIconContainer = document.getElementById("weather-icon-container");
const resultPop = document.getElementById("result-pop");
const resultDust = document.getElementById("result-dust");
const resultRecommendation = document.getElementById("result-recommendation");
const tagButtons = document.querySelectorAll(".tag-btn");
// 검색 및 날씨 조회 함수
function searchWeather(dateStr) {
    // 1. 공백 제거 및 소문자 정규화
    let cleanDate = dateStr.trim();
    // 1.1. 간편 입력 편의 키워드 처리
    if (cleanDate === "오늘") {
        cleanDate = "2026-06-21";
    } else if (cleanDate === "어제") {
        cleanDate = "2026-06-20";
    } else if (cleanDate === "내일") {
        cleanDate = "2026-06-22";
    }
    // 1.2. 숫자만 입력 또는 '일'이 붙은 경우 처리 (예: 21, 21일, 5, 05)
    const dayRegex = /^(\d{1,2})일?$/;
    const dayMatch = cleanDate.match(dayRegex);
    if (dayMatch) {
        const dayNum = parseInt(dayMatch[1], 10);
        if (dayNum >= 1 && dayNum <= 30) {
            const formattedDay = String(dayNum).padStart(2, '0');
            cleanDate = `2026-06-${formattedDay}`;
        }
    }
    // 2. 유효성 검사
    if (!cleanDate) {
        showError("날짜를 입력해 주세요.");
        return;
    }
    // YYYY-MM-DD 형식 매칭 (정규표현식)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(cleanDate)) {
        showError("날짜 형식이 올바르지 않습니다. (예: 21, 오늘, 2026-06-21)");
        return;
    }
    // 2026년 6월 범위 검사 (2026-06-01 ~ 2026-06-30)
    const isJune2026 = cleanDate.startsWith("2026-06-");
    const dayPart = parseInt(cleanDate.substring(8, 10), 10);
    
    if (!isJune2026 || isNaN(dayPart) || dayPart < 1 || dayPart > 30) {
        showError("2026년 6월 데이터만 조회 가능합니다. (2026-06-01 ~ 2026-06-30)");
        return;
    }
    // 3. 데이터 조회
    const weatherData = weatherDatabase[cleanDate];
    if (!weatherData) {
        showError("해당 날짜의 날씨 데이터를 찾을 수 없습니다.");
        return;
    }
    // 4. 결과 표시
    displayWeatherCard(cleanDate, weatherData);
}
// 에러 표시 함수
function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove("hidden");
    
    // 에러 발생 시 결과 카드는 숨기고 플레이스홀더 표시
    weatherCard.classList.add("hidden");
    placeholderCard.classList.remove("hidden");
    
    // 포커스를 검색란에 제공
    dateInput.focus();
}
// 기온 및 상태별 추천 옷차림 생성 함수
function getOutfitRecommendation(temp, status) {
    let recommendation = "";
    
    if (temp >= 28) {
        recommendation = "👕 민소매, 반바지, 원피스 등 시원하고 가벼운 옷차림이 좋습니다. 자외선 차단에 신경 쓰세요!";
    } else if (temp >= 23) {
        recommendation = "👕 반팔 티셔츠, 얇은 셔츠, 면바지 또는 청바지가 적당한 따뜻한 날씨입니다.";
    } else {
        recommendation = "🧥 얇은 가디건이나 바람막이, 긴팔 티셔츠를 입어 체온을 조절하는 것이 좋습니다.";
    }
    if (status === "비" || status === "소나기") {
        recommendation += " ☂️ 외출 시 우산을 꼭 챙기세요!";
    } else if (status === "바람") {
        recommendation += " 💨 바람이 강하니 펄럭이지 않는 외투나 모자를 추천합니다.";
    }
    
    return recommendation;
}
// 날씨 카드 화면 렌더링 함수
function displayWeatherCard(date, data) {
    // 에러 메시지 숨김
    errorMessage.classList.add("hidden");
    
    // 카드 내용 업데이트
    resultDate.textContent = date;
    resultTemp.textContent = data.temp;
    resultStatus.textContent = data.status;
    
    // 아이콘 매핑
    const iconSvg = weatherIcons[data.icon] || weatherIcons.sunny;
    weatherIconContainer.innerHTML = iconSvg;
    
    // 강수확률 및 미세먼지 업데이트
    resultPop.textContent = data.pop;
    resultDust.textContent = data.dust;
    
    // 추천 옷차림 제공
    resultRecommendation.textContent = getOutfitRecommendation(data.temp, data.status);
    
    // 플레이스홀더 숨기고 결과 카드 표시
    placeholderCard.classList.add("hidden");
    weatherCard.classList.remove("hidden");
}
// 폼 서브밋 이벤트
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    searchWeather(dateInput.value);
});
// 추천 검색어 태그 버튼 이벤트
tagButtons.forEach(button => {
    button.addEventListener("click", () => {
        const dateValue = button.getAttribute("data-date");
        dateInput.value = dateValue;
        searchWeather(dateValue);
    });
});
// 입력값 검증 도중 입력창 클릭 시 에러 메시지 초기화 편의성 제공
dateInput.addEventListener("input", () => {
    if (!errorMessage.classList.contains("hidden")) {
        errorMessage.classList.add("hidden");
    }
});
