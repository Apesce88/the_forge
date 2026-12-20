// ============================================================
// THE FORGE — Day / Home / Library screens
// Plain script (not an ES module): everything stays global.
// Loaded before the main inline script; functions only, no load-time code.
// ============================================================

// ── Screen: Plan ───────────────────────────────────────────────────────────
function renderPlan() {
  var cardsHTML = state.days.map(function(d, i) {
    return '<button class="day-card ' + d.color + '" onclick="tapDay(' + i + ')">'
      + '<div class="day-number">Day ' + d.num + '</div>'
      + '<div class="day-title">' + d.title + '</div>'
      + '<div class="day-subtitle">' + d.sub + '</div>'
      + '<div class="day-bar"></div>'
      + '</button>';
  }).join('');
 
  return '<div class="home-header">'
    + '<div class="home-eyebrow">7-Day Program</div>'
    + '<div class="home-title">The Forge</div>'
    + '<div class="home-subtitle">Hypertrophy &nbsp;·&nbsp; Power &nbsp;·&nbsp; Speed</div>'
    + '</div>'
    + '<div class="stats-row">'
    + '<div class="stat-card"><div class="stat-num">2</div><div class="stat-label">Upper Days</div></div>'
    + '<div class="stat-card"><div class="stat-num">2</div><div class="stat-label">Lower Days</div></div>'
    + '<div class="stat-card"><div class="stat-num">1+1</div><div class="stat-label">Speed + Aux</div></div>'
    + '</div>'
    + '<div class="day-grid">' + cardsHTML + '</div>'
    + '<div class="forge-mark">The Forge &nbsp;·&nbsp; Beta v0.6</div>';
}

// ── Screen: Day Detail ─────────────────────────────────────────────────────
function renderDay(index) {
  var d = state.days[index];
  var c = d.color;
  var addBtnColor = c === 'red' ? 'var(--red)' : c === 'grey' ? 'var(--text-sec)' : 'var(--lime)';
  var addBtnBg = c === 'red' ? 'var(--red-dim)' : c === 'grey' ? '#1f1f1f' : 'var(--lime-dim)';
  var addBtnStyle = ' style="border-color:' + addBtnColor + ';background:' + addBtnBg + ';color:' + addBtnColor + ';"';
  var html = '<div class="day-detail-header">'
    + '<button class="back-btn" onclick="goBack()"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>Back</button>'
    + '<div class="day-detail-badge">'
    + '<div class="day-detail-num ' + c + '">' + d.num + '</div>'
    + '<div class="day-detail-info"><h1>' + d.title + '</h1><div class="detail-sub ' + c + '">' + d.sub + '</div></div>'
    + '</div></div>'
    + '<div class="day-focus-text">' + d.focus + '</div>'
    + '<div class="detail-divider"></div>';

  if (d.tiers) {
    var wColor = d.color === 'red' ? 'var(--red)' : d.color === 'grey' ? 'var(--text-sec)' : 'var(--lime)';
    var wBg = d.color === 'red' ? 'rgba(239,68,68,0.06)' : d.color === 'grey' ? 'rgba(160,160,160,0.06)' : 'rgba(163,230,53,0.06)';
    var wGlow = d.color === 'red' ? 'rgba(239,68,68,0.25)' : d.color === 'grey' ? 'rgba(160,160,160,0.15)' : 'rgba(163,230,53,0.25)';
    html += '<div style="padding: 0 16px 16px;display:flex;justify-content:center;">'
      + '<button onclick="startWorkout(' + index + ')" style="'
      + 'width:70%;padding:11px;border-radius:14px;'
      + 'border:1.5px solid ' + wColor + ';'
      + 'background:' + wBg + ';color:' + wColor + ';'
      + 'font-size:14px;font-family:var(--font-body);letter-spacing:0.1em;'
      + 'font-weight:700;cursor:pointer;'
      + 'box-shadow:0 0 12px ' + wGlow + ';">START WORKOUT</button>'
      + '</div>';
  }
  
  if (d.field) {
    var fWarm = null, fCool = null;
    d.field.forEach(function(f) { if (f.kind === 'warmup') fWarm = f; else if (f.kind === 'cooldown') fCool = f; });
    html += '<div style="padding: 0 16px 16px;display:flex;justify-content:center;">'
      + '<button onclick="startWorkout(' + index + ')" style="'
      + 'width:70%;padding:11px;border-radius:14px;'
      + 'border:1.5px solid var(--red);'
      + 'background:rgba(239,68,68,0.06);color:var(--red);'
      + 'font-size:14px;font-family:var(--font-body);letter-spacing:0.1em;'
      + 'font-weight:700;cursor:pointer;'
      + 'box-shadow:0 0 12px rgba(239,68,68,0.25);">START WORKOUT</button>'
      + '</div>';

    // Static warmup (removable)
    html += '<div class="tier-section">';
    if (fWarm) {
      var wKey = 'static-' + index + '-warmup';
      html += '<div class="field-step dc-' + c + '">'
        + (fWarm.icon ? '<div class="field-step-icon">' + fWarm.icon + '</div>' : '')
        + '<div class="field-step-text">' + fWarm.text + '</div>'
        + staticMenuBtn(wKey)
        + '</div>'
        + staticActionsHTML(wKey, 'removeStaticBlock(' + index + ",'warmup')", '0 0 8px');
    }
    
    // Customizable exercises (up to 3)
    var fieldExes = d.exercises || [];
    if (fieldExes.length === 0) {
      html += '<div class="day-empty-tier">No exercises added yet</div>';
    } else {
      fieldExes.forEach(function(ex, ei) {
        var key = 'field-' + index + '-' + ei;
        var menuOpen = state.openMenuId === key;
        html += '<div class="ex-card dc-' + c + (ex.cat ? ' cat-' + ex.cat : '') + '">'
          + '<div class="ex-card-header">'
          + '<div class="ex-name">' + ex.name + '</div>'
          + '<button class="ex-menu-btn" onclick="toggleMenu(\'' + key + '\')">•••</button>'
          + '</div>';
        if (menuOpen) {
          html += '<div class="ex-actions">'
            + '<button class="ex-action-btn ex-action-remove" onclick="removeFieldEx(' + index + ',' + ei + ')">📋 Remove</button>'
            + '</div>';
        }
        if (ex.cat === 'dynamic') {
          html += dynOptsHTML(ex);
        } else if (ex.fw) {
          html += '<div class="equip-content">' + ex.fw + '</div>';
        }
        html += '</div>';
      });
    }

    if (fieldExes.length < 3) {
      html += '<button class="add-ex-btn"' + addBtnStyle + ' onclick="openFieldExModal(' + index + ')">+ Add Exercise</button>';
    }

    // Static cooldown (removable)
    if (fCool) {
      var cKey = 'static-' + index + '-cooldown';
      html += '<div class="field-step dc-' + c + '" style="margin-top:8px;">'
        + (fCool.icon ? '<div class="field-step-icon">' + fCool.icon + '</div>' : '')
        + '<div class="field-step-text">' + fCool.text + '</div>'
        + staticMenuBtn(cKey)
        + '</div>'
        + staticActionsHTML(cKey, 'removeStaticBlock(' + index + ",'cooldown')", '0 0 8px');
    }
    html += '</div>';
  }
  
  if (d.recovery) {
      html += '<div style="padding: 0 16px 16px;display:flex;justify-content:center;">'
      + '<button onclick="startWorkout(' + index + ')" style="'
      + 'width:70%;padding:11px;border-radius:14px;'
      + 'border:1.5px solid #a0a0a0;'
      + 'background:rgba(200,200,200,0.06);color:#d0d0d0;'
      + 'font-size:14px;font-family:var(--font-body);letter-spacing:0.1em;'
      + 'font-weight:700;cursor:pointer;'
      + 'box-shadow:0 0 12px rgba(200,200,200,0.25);">START WORKOUT</button>'
      + '</div>';
    d.recovery.forEach(function(r, ri){
      var rKey = 'static-' + index + '-recovery-' + ri;
      html += '<div class="recovery-card dc-' + c + '">'
        + (r.icon ? '<div class="recovery-icon">'+r.icon+'</div>' : '')
        + '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">'
        + '<div class="recovery-title">'+r.title+'</div>'
        + staticMenuBtn(rKey)
        + '</div>'
        + '<div class="recovery-desc">'+r.desc+'</div></div>'
        + staticActionsHTML(rKey, 'removeStaticBlock(' + index + ",'recovery'," + ri + ')', '-2px 16px 8px');
    });
  }
 
  if (d.tiers) {
    d.tiers.forEach(function(tier, ti) {
      html += '<div class="tier-section">'
        + '<div class="tier-label"><span class="tier-icon">'+tier.icon+'</span><span class="tier-name '+c+'">'+tier.label+'</span></div>';

      if (tier.exercises.length === 0) {
        html += '<div class="day-empty-tier">No exercises added yet</div>';
      }
        else {
        tier.exercises.forEach(function(ex, ei) {
          var key = index + '-' + ti + '-' + ei;
          var activeTab = state.equipTabs[key] || 0;
          var vals = [ex.fw, ex.mb, ex.bw];
          var isSimple = ex.fw === ex.mb && ex.mb === ex.bw;
          var menuOpen = state.openMenuId === key;
 
          html += '<div class="ex-card dc-' + c + (ex.cat ? ' cat-' + ex.cat : '') + '" data-key="' + key + '">'
            + '<div class="ex-card-header">'
            + '<div style="display:flex;align-items:center;gap:8px;">'
            + '<div class="ex-name">' + ex.name + '</div>'
            + (ex.mainLift ? '<span style="font-size:8px;font-family:var(--font-body);letter-spacing:0.12em;color:var(--gold-metal);border:1px solid var(--gold-metal);border-radius:4px;padding:2px 6px;box-shadow:0 0 6px rgba(200,146,42,0.3);">MAIN</span>' : '')
            + '</div>'
            + '<button class="ex-menu-btn" onclick="toggleMenu(\'' + key + '\')">•••</button>'
            + '</div>';
 
          if (menuOpen) {
            html += '<div class="ex-actions">'
              + '<button class="ex-action-btn ex-action-edit" onclick="openEditDayModal(' + index + ',' + ti + ',' + ei + ')">Edit</button>'
              + '<button class="ex-action-btn" style="background:rgba(200,146,42,0.08);border-color:rgba(200,146,42,0.4);color:var(--gold-metal);" onclick="setMainLift(' + index + ',' + ti + ',' + ei + ')">' + (ex.mainLift ? 'Unset Main' : 'Main Lift') + '</button>'
              + '<button class="ex-action-btn ex-action-remove" onclick="removeDayEx(' + index + ',' + ti + ',' + ei + ')">Remove</button>'
              + '</div>';
          }
 
if (ex.cat === 'dynamic') {
            html += dynOptsHTML(ex);
          } else if (!isSimple) {
            html += '<div class="equip-tabs">'
              + ['Free Weight','Machine/Band','Bodyweight'].map(function(t,i){
                  return '<button class="equip-tab'+(i===activeTab?' active':'')+'" onclick="switchTab(\''+key+'\','+i+')">'+t+'</button>';
                }).join('')
              + '</div>'
              + '<div class="equip-content">'+vals[activeTab]+'</div>';
          } else {
            html += '<div class="equip-content">'+ex.fw+'</div>';
          }

          if (ex.notes) {
            html += '<div class="ex-notes">' + escHtml(ex.notes) + '</div>';
          }

          html += '</div>';
        });
      }
      
      html += '<button class="add-ex-btn"' + addBtnStyle + ' onclick="openAddDayModal(' + index + ',' + ti + ')">'
        + '+ Add Exercise'
        + '</button>';
      html += '</div>';
    });
  }
 
  if (d.note) {
    var nKey = 'static-' + index + '-note';
    html += '<div class="day-note dc-' + c + '" style="display:flex;align-items:flex-start;gap:12px;">'
      + '<div style="flex:1;">' + d.note + '</div>'
      + staticMenuBtn(nKey)
      + '</div>'
      + staticActionsHTML(nKey, 'removeStaticBlock(' + index + ",'note')", '-12px 16px 20px');
  }
  html += '<div class="forge-mark">The Forge &nbsp;·&nbsp; Beta v0.6</div>';
  return html;
}
 
// ── Main Lift toggle — one per day max ─────────────────────────────────────
function setMainLift(di, ti, ei) {
  var target = state.days[di].tiers[ti].exercises[ei];
  var wasMain = target.mainLift === true;
  // Clear all main lift flags on this day — only one allowed
  state.days[di].tiers.forEach(function(tier) {
    tier.exercises.forEach(function(ex) { delete ex.mainLift; });
  });
  // Toggle: if it wasn't main, set it; if it was, leave all cleared
  if (!wasMain) target.mainLift = true;
  saveDays();
  state.openMenuId = null;
  render();
}

// ── Remove exercise from day → add to library ──────────────────────────────
function removeDayEx(di, ti, ei) {
  var ex = state.days[di].tiers[ti].exercises[ei];
  // Add to library if not already there
  var exists = state.library.some(function(e){ return e.name === ex.name; });
  if (!exists) {
    state.library.push({ id: genId(), name: ex.name, cat: 'upper', fw: ex.fw, mb: ex.mb, bw: ex.bw });
    saveLibrary();
  }
  state.days[di].tiers[ti].exercises.splice(ei, 1);
  saveDays();
  state.openMenuId = null;
  render();
}
 
// ── Edit exercise in day ───────────────────────────────────────────────────
function openEditDayModal(di, ti, ei) {
  var ex = state.days[di].tiers[ti].exercises[ei];
  openModal({ mode:'editDay', di:di, ti:ti, ei:ei, name:ex.name, cat:'upper', fw:ex.fw, mb:ex.mb, bw:ex.bw, notes:ex.notes||'' });
}
 
function saveEditDayExercise() {
  var m = state.modal;
  if (!m || !m.name.trim()) return;
  var prevEx = state.days[m.di].tiers[m.ti].exercises[m.ei] || {};
  state.days[m.di].tiers[m.ti].exercises[m.ei] = {
    name: m.name.trim(), fw: m.fw.trim(), mb: m.mb.trim(), bw: m.bw.trim(),
    cat: prevEx.cat || '',
    mainLift: prevEx.mainLift || false,
    notes: (m.notes || '').trim()
  };
  saveDays();
  closeModal();
}

// Dynamic exercises show Distance / Volume / Rest instead of equipment variants.
// One renderer so library, picker, and day card can never drift apart again.
function toggleLibExpand(id) {
  state.libExpanded[id] = !state.libExpanded[id];
  render();
}

function dynOptsHTML(ex) {
  return '<div class="lib-ex-options">'
    + '<div class="lib-ex-option">DIST: <span>' + escHtml(ex.fw || '—') + '</span></div>'
    + '<div class="lib-ex-option">VOL: <span>' + escHtml(ex.mb || '—') + '</span></div>'
    + '<div class="lib-ex-option">REST: <span>' + escHtml(ex.bw || '—') + '</span></div>'
    + '</div>';
}

// Same three values on one line, for the session card header
function dynInlineHTML(ex) {
  return '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:10px;padding:8px 10px;'
    + 'background:var(--grey-mid);border-radius:8px;font-size:11px;'
    + 'font-family:var(--font-body);color:var(--text-mute);letter-spacing:0.04em;">'
    + '<span>DIST: <span style="color:var(--text-pri);">' + escHtml(ex.fw || '—') + '</span></span>'
    + '<span>VOL: <span style="color:var(--text-pri);">' + escHtml(ex.mb || '—') + '</span></span>'
    + '<span>REST: <span style="color:var(--text-pri);">' + escHtml(ex.bw || '—') + '</span></span>'
    + '</div>';
}
  
// ── Exercise search + filter (shared by the Library and every picker) ───────
var LIB_CATS = ['upper','lower','power','dynamic','core','recovery'];

function exMatchesQuery(e, q) {
  return [e.name, e.fw, e.mb, e.bw].some(function(t) { return (t || '').toLowerCase().indexOf(q) !== -1; });
}

// Typing searches every category; with an empty box the tab filters ('all' = everything)
function filterExercises(cats, activeCat, query) {
  var q = (query || '').trim().toLowerCase();
  return state.library.filter(function(e) {
    if (cats.indexOf(e.cat) === -1) return false;
    if (q) return exMatchesQuery(e, q);
    return activeCat === 'all' || e.cat === activeCat;
  });
}

function catTabsHTML(cats, activeCat, fnName) {
  return ['all'].concat(cats).map(function(c) {
    return '<button class="cat-tab cat-' + c + (activeCat === c ? ' active' : '') + '" onclick="' + fnName + '(\'' + c + '\')">'
      + c.charAt(0).toUpperCase() + c.slice(1) + '</button>';
  }).join('');
}

function searchBoxHTML(id, value, handler) {
  return '<input id="' + id + '" class="form-input" type="search" placeholder="Search" '
    + 'value="' + escHtml(value || '') + '" oninput="' + handler + '(this.value)" '
    + 'autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" '
    + 'style="margin-bottom:0;font-size:16px;font-family:var(--font-title);font-weight:700;">';
}

// ── Screen: My Exercises Library ───────────────────────────────────────────
function renderLibrary() {
  var q = state.libQuery || '';
  return '<div class="lib-header">'
    + '<div class="home-eyebrow">Exercise Bank</div>'
    + '<div class="lib-title">My Exercises</div>'
    + '<div class="lib-sub">' + state.library.length + ' exercises · tap ••• to edit or delete</div>'
    + '</div>'
    + '<div style="padding:0 16px;">' + searchBoxHTML('lib-search', q, 'onLibSearch') + '</div>'
    + '<div class="cat-tabs" id="lib-tabs"' + (q.trim() ? ' style="opacity:0.4;"' : '') + '>'
    + catTabsHTML(LIB_CATS, state.libCat, 'setLibCat') + '</div>'
    + '<div class="lib-section-pad">'
    + '<div id="lib-list">' + libListHTML() + '</div>'
    + '<button class="lib-add-btn' + (state.libCat && state.libCat !== 'all' ? ' cat-' + state.libCat : '') + '" onclick="openAddLibModal()">+ Add Exercise</button>'
    + '</div>'
    + '<div class="forge-mark">The Forge &nbsp;·&nbsp; Beta v0.6</div>';
}

function libListHTML() {
  var filtered = filterExercises(LIB_CATS, state.libCat, state.libQuery);
  if (filtered.length === 0) {
    return (state.libQuery || '').trim()
      ? '<div class="lib-empty"><div class="lib-empty-icon">📋</div>No matches.</div>'
      : '<div class="lib-empty"><div class="lib-empty-icon">📋</div>No exercises in this category yet.<br/>Tap + to add one.</div>';
  }
  var exHTML = '';
  filtered.forEach(function(ex) {
    var menuOpen = state.openMenuId === ex.id;
    var isOpen = !!state.libExpanded[ex.id];
    exHTML += '<div class="lib-ex-card' + (ex.cat ? ' cat-' + ex.cat : '') + '" onclick="toggleLibExpand(\''+ex.id+'\')">'
      + '<div class="lib-ex-header">'
      + '<div><div class="lib-ex-name">'+ex.name+'</div></div>'
      + '<div style="display:flex;align-items:center;gap:8px;">'
      + '<span style="font-size:10px;color:var(--text-mute);">' + (isOpen ? '▲' : '▼') + '</span>'
      + '<button class="lib-ex-menu-btn" onclick="event.stopPropagation();toggleMenu(\''+ex.id+'\')">•••</button>'
      + '</div>'
      + '</div>';

    if (menuOpen) {
      exHTML += '<div class="lib-ex-actions" onclick="event.stopPropagation();">'
        + '<button class="lib-ex-action lib-ex-edit" onclick="event.stopPropagation();openEditLibModal(\''+ex.id+'\')">✏️ Edit</button>'
        + '<button class="lib-ex-action lib-ex-delete" onclick="event.stopPropagation();deleteLibEx(\''+ex.id+'\')">🗑 Delete</button>'
        + '</div>';
    }

    if (isOpen) {
      exHTML += (ex.cat === 'dynamic'
        ? dynOptsHTML(ex)
        : '<div class="lib-ex-options">'
          + '<div class="lib-ex-option">Weighted: <span>'+ex.fw+'</span></div>'
          + '<div class="lib-ex-option">Machine/Band: <span>'+ex.mb+'</span></div>'
          + '<div class="lib-ex-option">Bodyweight: <span>'+ex.bw+'</span></div>'
          + '</div>')
        + (ex.notes ? '<div class="ex-notes"><span style="color:var(--text-mute);">Notes: </span>' + escHtml(ex.notes) + '</div>' : '');
    }
    exHTML += '</div>';
  });
  return exHTML;
}

// Redraws only the list so the keyboard stays up while typing
function onLibSearch(v) {
  state.libQuery = v;
  var list = document.getElementById('lib-list');
  var tabs = document.getElementById('lib-tabs');
  if (list) list.innerHTML = libListHTML();
  if (tabs) tabs.style.opacity = v.trim() ? '0.4' : '';
}

// ── Exercise pickers (add/replace in day cards, field day, live session) ────
function pickerConfig(m) {
  var pc = state.pickerCat;
  if (m.mode === 'replaceSession') return {
    title: 'Replace Exercise', cats: LIB_CATS, cat: pc || 'upper',
    pick: function(id) { return 'confirmReplaceSessionExercise(' + m.ei + ',\'' + id + '\')'; },
    add: 'openNewExFromSession(\'replace\',' + m.ei + ')'
  };
  if (m.mode === 'addSession') return {
    title: 'Add to ' + escHtml(m.tier || ''), cats: ['upper','lower','power','dynamic','core'],
    cat: (pc && pc !== 'recovery') ? pc : 'upper',
    pick: function(id) { return 'confirmAddSessionExercise(\'' + id + '\')'; },
    add: 'openNewExFromSession(\'add\',\'' + escHtml(m.tier || '') + '\')'
  };
  if (m.mode === 'addField') return {
    title: 'Add Exercise', cats: LIB_CATS, cat: pc || 'dynamic',
    pick: function(id) { return 'addFieldEx(' + m.di + ',\'' + id + '\')'; },
    add: 'openNewExFromField(' + m.di + ')'
  };
  return {
    title: 'Add Exercise', cats: LIB_CATS, cat: pc || 'upper',
    pick: function(id) { return 'addExToDay(' + m.di + ',' + m.ti + ',\'' + id + '\')'; },
    add: 'openNewExFromDay(' + m.di + ',' + m.ti + ')'
  };
}

function pickerListHTML(m) {
  var cfg = pickerConfig(m);
  var list = filterExercises(cfg.cats, cfg.cat, state.pickerQuery);
  if (list.length === 0) {
    return '<div class="lib-empty"><div class="lib-empty-icon">📋</div>'
      + ((state.pickerQuery || '').trim() ? 'No matches.' : 'No exercises in this category.') + '</div>';
  }
  return list.map(function(ex) {
    var menuOpen = state.pickerMenuId === ex.id;
    return '<div class="picker-ex-btn' + (ex.cat ? ' cat-' + ex.cat : '') + '" role="button" onclick="' + cfg.pick(ex.id) + '">'
      + '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">'
      + '<div class="picker-ex-name">' + ex.name + '</div>'
      + '<button class="lib-ex-menu-btn" style="flex-shrink:0;" onclick="event.stopPropagation();togglePickerMenu(\'' + ex.id + '\')">•••</button>'
      + '</div>'
      + (menuOpen
        ? '<div class="lib-ex-actions" style="margin:4px 0 8px;" onclick="event.stopPropagation();">'
          + '<button class="lib-ex-action lib-ex-edit" onclick="event.stopPropagation();editFromPicker(\'' + ex.id + '\')">✏️ Edit</button>'
          + '<button class="lib-ex-action lib-ex-delete" onclick="event.stopPropagation();deleteFromPicker(\'' + ex.id + '\')">🗑 Delete</button>'
          + '</div>'
        : '')
      + (ex.cat === 'dynamic' ? dynOptsHTML(ex) : '<div class="picker-ex-opts">' + ex.fw + '</div>')
      + '</div>';
  }).join('');
}

// ••• on picker rows — redraws only the list so search and scroll stay put
function togglePickerMenu(id) {
  state.pickerMenuId = state.pickerMenuId === id ? null : id;
  var list = document.getElementById('picker-list');
  if (list && state.modal) list.innerHTML = pickerListHTML(state.modal);
}

// Edit opens the library form; Save or Cancel comes back to this picker
function editFromPicker(id) {
  var ex = state.library.find(function(e) { return e.id === id; });
  if (!ex) return;
  var back = state.modal;
  state.pickerMenuId = null;
  state.modal = { mode: 'editLib', id: id, name: ex.name, cat: ex.cat, fw: ex.fw, mb: ex.mb, bw: ex.bw, notes: ex.notes || '', returnTo: back };
  render();
}

function deleteFromPicker(id) {
  state.library = state.library.filter(function(e) { return e.id !== id; });
  state.pickerMenuId = null;
  saveLibrary();
  var list = document.getElementById('picker-list');
  if (list && state.modal) list.innerHTML = pickerListHTML(state.modal);
}

function pickerSheetHTML(m) {
  var cfg = pickerConfig(m);
  var q = state.pickerQuery || '';
  return '<div class="modal-overlay" onclick="closeModal()">'
    + '<div class="modal-sheet" onclick="event.stopPropagation()">'
    + '<div class="modal-handle"></div>'
    + '<div class="modal-title">' + cfg.title + '</div>'
    + searchBoxHTML('picker-search', q, 'onPickerSearch')
    + '<div class="cat-tabs" id="picker-tabs" style="padding:12px 0;' + (q.trim() ? 'opacity:0.4;' : '') + '">'
    + catTabsHTML(cfg.cats, cfg.cat, 'setPickerCat') + '</div>'
    + '<div id="picker-list" style="max-height:min(34vh, calc(90vh - 340px));min-height:160px;overflow-y:auto;">' + pickerListHTML(m) + '</div>'
    + '<button onclick="' + cfg.add + '" '
    + 'style="display:block;width:100%;margin:8px 0 0;padding:10px;border-radius:10px;'
    + 'border:1.5px solid var(--gold-metal);background:var(--gold-dim);color:var(--gold-metal);'
    + 'font-size:11px;font-family:var(--font-body);letter-spacing:0.08em;cursor:pointer;">'
    + '+ NEW EXERCISE</button>'
    + '<div style="margin-top:12px;"><button class="btn-cancel" onclick="closeModal()">Cancel</button></div>'
    + '</div></div>';
}

// Redraws only the list so the keyboard stays up while typing
function onPickerSearch(v) {
  state.pickerQuery = v;
  var list = document.getElementById('picker-list');
  var tabs = document.getElementById('picker-tabs');
  if (list && state.modal) list.innerHTML = pickerListHTML(state.modal);
  if (tabs) tabs.style.opacity = v.trim() ? '0.4' : '';
}

// ── Static day blocks: remove + hand off to the exercise library ───────────
function staticMenuBtn(key) {
  return '<button class="ex-menu-btn" style="margin-left:auto;flex-shrink:0;align-self:flex-start;" '
    + 'onclick="toggleMenu(\'' + key + '\')">•••</button>';
}

function staticActionsHTML(key, removeCall, margin) {
  if (state.openMenuId !== key) return '';
  return '<div class="ex-actions" style="margin:' + margin + ';">'
    + '<button class="ex-action-btn ex-action-remove" onclick="' + removeCall + '">📋 Remove</button>'
    + '</div>';
}

function dayHasStatic(dayIndex, kind) {
  var d = state.days[dayIndex];
  return !!(d && d.field && d.field.some(function(f) { return f.kind === kind; }));
}

// Adds the removed block to the library unless an exercise with that name exists
function libAddIfMissing(name, cat, fw, mb, bw) {
  var key = name.trim().toLowerCase();
  var exists = state.library.some(function(e) { return (e.name || '').trim().toLowerCase() === key; });
  if (exists) return;
  state.library.push({ id: genId(), name: name, cat: cat, fw: fw, mb: mb, bw: bw, notes: '' });
  saveLibrary();
}

function removeStaticBlock(dayIndex, kind, idx) {
  var d = state.days[dayIndex];
  if (!d) return;
  if (kind === 'warmup' || kind === 'cooldown') {
    var fi = -1;
    (d.field || []).forEach(function(f, i) { if (f.kind === kind) fi = i; });
    if (fi === -1) return;
    if (kind === 'warmup') {
      libAddIfMissing('Dynamic Warmup', 'dynamic', 'A-skips · high knees · leg swings', '5 minutes', 'None — continuous');
    } else {
      libAddIfMissing('Cool Down + Light Stretch', 'recovery', 'Light stretch · walk it out', '5–10 minutes', 'Easy pace');
    }
    d.field.splice(fi, 1);
  } else if (kind === 'recovery') {
    var r = (d.recovery || [])[idx];
    if (!r) return;
    libAddIfMissing(r.title, 'recovery', r.desc, r.desc, r.desc);
    d.recovery.splice(idx, 1);
  } else if (kind === 'note') {
    if (!d.note) return;
    libAddIfMissing('Tempo Run', 'dynamic', '20–30 min', 'Conversational pace', 'None — continuous');
    delete d.note;
  }
  saveDays();
  state.openMenuId = null;
  render();
}
