export enum PageNavigationEnum {

    NEUIGKEITEN = 'Neuigkeiten',
    PROFIL = 'Profil',
    EINSTELLUNGEN = 'Einstellungen'
}


export interface PageDisplayInfo {
  title: string;
  iconFileName: string; // z.B. 'news-icon.png'
  description: string;
}