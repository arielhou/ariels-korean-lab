
const vowelData = {
    "ㅏ": {
        name: "아",
        title: "基础元音 ㅏ",
        description: "ㅏ 是韩语的基础元音之一。",
        tip: "发音时自然张开嘴巴，舌头保持放松。注意不要刻意发成带有明显滑音的音。"
    },

    "ㅓ": {
        name: "어",
        title: "基础元音 ㅓ",
        description: "ㅓ 是一个需要特别注意的基础元音。",
        tip: "先听标准发音，再观察自己的嘴型。不要简单地把它等同于某个中文韵母。"
    },

    "ㅗ": {
        name: "오",
        title: "基础元音 ㅗ",
        description: "ㅗ 是一个圆唇元音。",
        tip: "发音时嘴唇向前收圆，注意保持稳定的嘴型。"
    },

    "ㅜ": {
        name: "우",
        title: "基础元音 ㅜ",
        description: "ㅜ 也是一个圆唇元音。",
        tip: "嘴唇向前突出并收圆，注意与 ㅗ 的发音区别。"
    },

    "ㅡ": {
        name: "으",
        title: "基础元音 ㅡ",
        description: "ㅡ 是韩语中很有代表性的元音。",
        tip: "嘴唇不要像发 ㅜ 一样向前突出，注意嘴型保持自然。"
    },

    "ㅣ": {
        name: "이",
        title: "基础元音 ㅣ",
        description: "ㅣ 是一个基础元音。",
        tip: "嘴角稍微向两侧展开，舌头位置相对靠前。"
    }
};

function showVowel(vowel) {
    const data = vowelData[vowel];

    const detail = document.getElementById("vowel-detail");

    detail.innerHTML = `
        <h3>${vowel} · ${data.name}</h3>
        <h4>${data.title}</h4>
        <p>${data.description}</p>
        <p><strong>Ariel 老师的提示：</strong>${data.tip}</p>
    `;
}
