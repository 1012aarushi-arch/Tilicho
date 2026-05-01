const modal = document.getElementById('formModal');
const btn = document.getElementById('formBtn');
const closeSpan = document.querySelector('.close');
const suggestionModal = document.getElementById('suggestionModal');
const suggestionBtn = document.getElementById('suggestionBtn');
const closeSuggestion = document.querySelector('.close-suggestion');

if (btn) {
    btn.onclick = function() { modal.style.display = 'block'; }
}
if (closeSpan) {
    closeSpan.onclick = function() { modal.style.display = 'none'; }
}
if (suggestionBtn) {
    suggestionBtn.onclick = function(e) {
        e.preventDefault();
        suggestionModal.style.display = 'block';
    }
}
if (closeSuggestion) {
    closeSuggestion.onclick = function() {
        suggestionModal.style.display = 'none';
    }
}
window.onclick = function(event) {
    if (event.target == modal) modal.style.display = 'none';
    if (event.target == suggestionModal) suggestionModal.style.display = 'none';
}

