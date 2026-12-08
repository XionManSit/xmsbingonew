(function(){
var css = document.createElement('style');
css.textContent = '*,*::before,*::after{animation:none!important;transition:none!important;box-shadow:none!important;text-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;scroll-behavior:auto!important}' +
'.xms-confetti,.xms-spark,.xms-emoji-terbang,.xms-v36-balloon,.xms-v36-coin,.xms-v36-ripple,#xmsV36Fx,#xmsV36Flash,#xmsV38Tepi,#xmsV39Disko{display:none!important}' +
'.cell:not(.mark):not(.free):not(.kena){color:#111!important;-webkit-text-fill-color:#111!important}';
document.head.appendChild(css);
['hujanKoin','kembangApi','balon','confettiBurst','hujanEmoji','disko','kilat','goyangLayar','ledakanBintang','hurufJatuh','chaseMulai','flash','pecahTombol'].forEach(function(n){
if(typeof window[n] === 'function') window[n] = function(){};
});
})();
