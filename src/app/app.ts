import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NavigationService } from './core/services/navigation-service';
import { PageNavigationEnum } from './core/enum/page-navigation-enum';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'signal-app';

  public navService = inject(NavigationService);
  public pages = PageNavigationEnum;
}


//  https://www.youtube.com/watch?v=gJZhdEJvZmc&t=152s

//  https://www.youtube.com/watch?v=rt55FcSyl4o


