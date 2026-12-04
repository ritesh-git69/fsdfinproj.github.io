// Analysis Page JS: Hall of Fame Tabs

var hofFuture = document.getElementById('hof-future');
var hofClosest = document.getElementById('hof-closest');
var hofRepeats = document.getElementById('hof-repeats');

document.getElementById('tab-future').addEventListener('click', function () {
  hofFuture.style.display = 'block';
  hofClosest.style.display = 'none';
  hofRepeats.style.display = 'none';
});

document.getElementById('tab-closest').addEventListener('click', function () {
  hofFuture.style.display = 'none';
  hofClosest.style.display = 'block';
  hofRepeats.style.display = 'none';
});

document.getElementById('tab-repeats').addEventListener('click', function () {
  hofFuture.style.display = 'none';
  hofClosest.style.display = 'none';
  hofRepeats.style.display = 'block';
});
