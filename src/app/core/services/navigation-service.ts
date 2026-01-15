import { computed, inject, Injectable, signal } from '@angular/core';
import { PageDisplayInfo, PageNavigationEnum } from '../enum/page-navigation-enum';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class NavigationService {

  private router = inject(Router);

  // Wir brauchen kein Subject mehr, wir nehmen die URL als Basis
  private currentUrl = toSignal(

    this.router.events.pipe(
      // 1. Nur Ereignisse durchlassen, die das Ende einer Navigation markieren
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      // 2. Aus dem Ereignis die finale URL (nach allen Redirects) extrahieren
      map(event => event.urlAfterRedirects)
    ),
    // 3. Startwert setzen, damit das Signal sofort einen Wert hat
    { initialValue: '/' }
  );

  public activePageSignal = computed(() => {
    // Logik die URL in Enum umwandelt (wie oben erklärt)
    const url = this.currentUrl();
    console.log(url);
    if (url?.includes(PageNavigationEnum.EINSTELLUNGEN)) {
      return PageNavigationEnum.EINSTELLUNGEN;
    }
    if (url?.includes(PageNavigationEnum.PROFIL)) {
      return PageNavigationEnum.PROFIL;
    }
    return PageNavigationEnum.NEUIGKEITEN;
  });

  // NEUES COMPUTED SIGNAL für die Anzeige-Informationen
  public pageDisplayInfo = computed<PageDisplayInfo>(() => {
    const currentPage = this.activePageSignal(); // Abhängigkeit von activePageSignal

    switch (currentPage) {
      case PageNavigationEnum.NEUIGKEITEN:
        return {
          title: 'Neuigkeiten',
          iconFileName: 'asus.jpg', // Annahme: Du hast ein Icon im assets-Ordner
          description: 'Hier findest du die neuesten Updates.'
        };
      case PageNavigationEnum.EINSTELLUNGEN:
        return {
          title: 'Einstellungen',
          iconFileName: 'asus.jpg', // Annahme: Du hast ein Icon im assets-Ordner
          description: 'Passe deine Präferenzen an.'
        };
        case PageNavigationEnum.PROFIL:
        return {
          title: 'Profil',
          iconFileName: 'asus.jpg', // Annahme: Du hast ein Icon im assets-Ordner
          description: 'Passe deine Präferenzen an.'
        };
      default:
        // Fallback für den Fall, dass currentPage einen unerwarteten Wert hat
        return {
          title: 'Unbekannt',
          iconFileName: 'default-icon.png',
          description: 'Willkommen in der App.'
        };
    }
  });

  // Deine gewünschte Methode nutzt jetzt einfach den Router
  navigateTo(newPage: PageNavigationEnum) {
    this.router.navigate([newPage]);
    // Sobald das passiert, reagiert das computed Signal automatisch!
  }



  // -----------------------------------------


}
