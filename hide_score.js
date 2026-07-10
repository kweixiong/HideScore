// ==UserScript==
// @name         小红书世界杯回放比分防剧透
// @namespace    https://github.com/kweixiong
// @version      1.1
// @description  替换比分为? : ?，点击比分位置，可以查看真实比分；同时隐藏回放页面的评论区，这里也有剧透
// @author       kweixiong
// @match        https://www.xiaohongshu.com/*
// @icon         https://bkimg.cdn.bcebos.com/pic/4bed2e738bd4b31c870101b8de8a307f9e2f07085239?x-bce-process=image/format,f_auto/quality,Q_70/resize,m_lfit,limit_1,w_536
// @grant        none
// @license MIT
// ==/UserScript==
 
(function() {
    'use strict';
 
    // 隐藏 interaction-container
    const style = document.createElement('style');
    style.innerHTML = '.interaction-container { display: none !important; }';
    document.head.appendChild(style);
 
    // 替换比分
    const scoreRegex = /^[\d\s\(\)]+[:：][\d\s\(\)]+$/;
    function hideScores() {
        const scoreSpans = document.querySelectorAll('span.xhs-match-card-vs');
 
        scoreSpans.forEach(span => {
            const text = span.innerText;
 
            if (scoreRegex.test(text) && span.dataset.revealed !== 'true') {
 
                span.dataset.originalScore = text;
                span.innerText = '? : ?';
 
                if (!span.dataset.processed) {
                    span.dataset.processed = 'true';
                    span.style.cursor = 'pointer';
 
                    span.addEventListener('click', function(event) {
                        if (event.button === 0) {
                            this.dataset.revealed = 'true';
                            this.innerText = this.dataset.originalScore;
                            event.stopPropagation();
                            event.preventDefault();
                        }
                    });
                }
            }
        });
    }
 
    hideScores();
 
    const observer = new MutationObserver(() => {
        hideScores();
    });
 
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
