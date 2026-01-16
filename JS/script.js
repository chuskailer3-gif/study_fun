document.addEventListener('DOMContentLoaded', ()=>{
	const app = document.getElementById('app');
	const themeToggle = document.getElementById('themeToggle');
	const menuBtn = document.getElementById('menuBtn');
	const sidebar = document.getElementById('sidebar');
	const barChart = document.getElementById('barChart');

	// Theme handling
	const saved = localStorage.getItem('theme');
	if(saved === 'green') document.documentElement.setAttribute('data-theme','green');
	themeToggle.addEventListener('click', ()=>{
		const isGreen = document.documentElement.getAttribute('data-theme') === 'green';
		if(isGreen){
	document.documentElement.removeAttribute('data-theme');
	localStorage.removeItem('theme');
	themeToggle.setAttribute('aria-pressed','false');
	document.documentElement.setAttribute('data-theme','green');
	localStorage.setItem('theme','green');
	themeToggle.setAttribute('aria-pressed','true');
	// Mobile menu
	menuBtn.addEventListener('click', ()=>{
		sidebar.classList.toggle('open');
	// Simple bar chart animation with demo data
	const data = [30,50,40,70,60,90,55];
	if(barChart){
	barChart.innerHTML = '';
	const max = Math.max(...data);
	data.forEach((v,i)=>{
	const bar = document.createElement('div');
	bar.className = 'bar';
	bar.style.height = '6px';
	bar.style.transitionDelay = (i*80)+'ms';
	barChart.appendChild(bar);
	// animate to final height
			requestAnimationFrame(()=>{
				setTimeout(()=>{
					bar.style.height = (v / max * 100) + '%';
				}, 60);
			});
		});
	}
});
