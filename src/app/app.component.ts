import {Component, HostListener, OnInit} from '@angular/core';
import {Router, RouterOutlet} from "@angular/router";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [
    RouterOutlet
  ]
})
export class AppComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit() {
  }

  /**
   * Prevent F5 reload error in Chrome Extension
   * Reload current route instead of causing ERR_FILE_NOT_FOUND
   */
  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    // F5 or Ctrl+R or Ctrl+Shift+R to reload
    if (event.key === 'F5' || (event.ctrlKey && event.key === 'r') || (event.ctrlKey && event.shiftKey && event.key === 'R')) {
      event.preventDefault();

      // Get current URL
      const currentUrl = this.router.url;
      console.log('[AppComponent] Reloading current route:', currentUrl);

      // Navigate to a dummy route then back to current route to simulate refresh
      this.router.navigateByUrl('/dashboards', {skipLocationChange: true}).then(() => {
        this.router.navigate([currentUrl]).then(() => {
        });
      });
    }
  }
}
