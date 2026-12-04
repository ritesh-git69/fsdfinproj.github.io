// Database Page JS: Schema Tabs, Table Search/Filter & Query Toggles

// 1. Schema Tabs (Tables vs Views)
var btnTables = document.getElementById('btn-tables');
var btnViews = document.getElementById('btn-views');
var panelTables = document.getElementById('panel-tables');
var panelViews = document.getElementById('panel-views');

btnTables.addEventListener('click', function () {
  panelTables.style.display = 'grid';
  panelViews.style.display = 'none';
});

btnViews.addEventListener('click', function () {
  panelTables.style.display = 'none';
  panelViews.style.display = 'grid';
});

// 2. Search and Filter Sample Data Table
var searchBox = document.getElementById('search-box');
var levelBox = document.getElementById('level-box');
var sampleBody = document.getElementById('sample-body');

function filterTable() {
  var searchText = searchBox.value.toLowerCase();
  var levelText = levelBox.value.toLowerCase();
  var rows = sampleBody.getElementsByTagName('tr');

  for (var i = 0; i < rows.length; i++) {
    var text = rows[i].textContent.toLowerCase();
    var hasSearch = text.indexOf(searchText) !== -1;
    var hasLevel = (levelText === 'all') || (text.indexOf(levelText) !== -1);
    rows[i].style.display = (hasSearch && hasLevel) ? '' : 'none';
  }
}

searchBox.addEventListener('input', filterTable);
levelBox.addEventListener('change', filterTable);

// 3. Show / Hide SQL Query Outputs (Q1, Q2, Q3)
function toggleQuery(btnId, outId) {
  var btn = document.getElementById(btnId);
  var out = document.getElementById(outId);

  btn.addEventListener('click', function () {
    if (out.style.display == 'none') {
      out.style.display = 'block';
      btn.textContent = 'Hide Output';
    } else {
      out.style.display = 'none';
      btn.textContent = 'Show Output';
    }
  });
}

toggleQuery('btn-q1', 'out-q1');
toggleQuery('btn-q2', 'out-q2');
toggleQuery('btn-q3', 'out-q3');
