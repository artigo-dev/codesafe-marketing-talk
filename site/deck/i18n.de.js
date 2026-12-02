/*	codesafe — the German for the texts the engine draws itself (the slides carry their German beside their
	English, in index.html). The English is the key, {name} a value filled in; a text missing here shows in
	English and is reported once in the console. */

window.DeckI18n = {...window.DeckI18n, de: {
	/* ---- the deck ---- */
	
	'codesafe: from the first threat to the verified patch': 'codesafe: von der ersten Bedrohung zum geprüften Patch',
	
	/* ---- the engine ---- */
	
	'German': 'Deutsch',
	'English / {language} (J)': 'Englisch / {language} (J)',
	'NOTES': 'NOTIZEN',
	
	// a demo's foot
	'replay': 'wiederholen',
	'speed': 'Tempo',
	'live': 'live',
	'Replay the demo (R)': 'Demo wiederholen (R)',
	'Change the speed (S)': 'Tempo ändern (S)',
	'Run it live (L)': 'Live ausführen (L)',
	'recorded ×{pace}': 'aufgezeichnet ×{pace}',
	'live, just now ×{pace}': 'live, gerade eben ×{pace}',
	'live: running…': 'live: läuft…',
	'live: running… {count} events': 'live: läuft… {count} Ereignisse',
	'live run failed: {message}': 'Live-Lauf fehlgeschlagen: {message}',
	'live: {message}': 'live: {message}',
	'no recording yet: run `php cli.php demo record`': 'noch keine Aufzeichnung: `php cli.php demo record` ausführen',
	'demo · {name} · in preparation': 'Demo · {name} · in Vorbereitung',
	
	// the list of keys (? or H) and the theme toggle
	'Dark / light (T)': 'Dunkel / hell (T)',
	'Shortcuts (?)': 'Tastenkürzel (?)',
	'Shortcuts': 'Tastenkürzel',
	'Close (Esc)': 'Schließen (Esc)',
	'Esc, ? or a click beside this list closes it': 'Esc, ? oder ein Klick neben die Liste schließt sie',
	'Moving': 'Bewegen',
	'Screen': 'Bildschirm',
	'Demos': 'Demos',
	'Mouse and touch': 'Maus und Touch',
	'Space': 'Leertaste',
	'next fragment, then next slide': 'nächster Schritt, dann nächste Folie',
	'back': 'zurück',
	'first / last slide': 'erste / letzte Folie',
	'the slide with that number': 'die Folie mit dieser Nummer',
	'every slide at once; a click or Enter opens one': 'alle Folien auf einmal; ein Klick oder Enter öffnet eine',
	'full screen': 'Vollbild',
	'blank screen': 'leerer Bildschirm',
	'dark / light': 'dunkel / hell',
	'English / {language}': 'Englisch / {language}',
	'the presenter\'s window: notes, next slide, clocks': 'das Fenster für Vortragende: Notizen, nächste Folie, Uhren',
	'this list': 'diese Liste',
	'replay the demo on this slide': 'die Demo auf dieser Folie wiederholen',
	'replay speed': 'Tempo der Wiedergabe',
	'run it live (only where the talk\'s server answers)': 'live ausführen (nur wo der Server des Vortrags antwortet)',
	'click, tap': 'Klick, Tippen',
	'right click': 'Rechtsklick',
	'swipe left': 'nach links wischen',
	'swipe right': 'nach rechts wischen',
	'next': 'weiter',
}};
