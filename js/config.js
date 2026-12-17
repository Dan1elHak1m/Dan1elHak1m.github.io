/* ==========================================================================
   EDIT THIS FILE to update the portfolio. No build step needed.
   - "repo"    = the exact GitHub repository name (case does not matter).
   - "aliases" = other names to try if you are not sure of the exact name.
   - "live"    = optional live link. If you leave it out, the site uses the repo's
                 "Website" field on GitHub, or its GitHub Pages address, automatically.
   ========================================================================== */
window.PORTFOLIO = {
  github: 'Dan1elHak1m',
  name: 'Daniel Hakim bin Rosli',
  email: 'dhakim641@gmail.com',
  phone: '016-638-7350',
  linkedin: 'https://www.linkedin.com/in/dh67',
  cv: 'assets/Daniel-Hakim-CV.pdf',

  featured: [
    {
      title: 'Masjid Nurul Iman website',
      repo: 'masjid-website',
      aliases: ['masjid-website', 'masjid', 'masjid-nurul-iman', 'nurul-iman', 'masjid-web'],
      live: 'https://dencool101.pythonanywhere.com/',
      blurb: 'A bilingual (Bahasa Malaysia / English) website for a mosque in Yan, Kedah: prayer times with a countdown to the next prayer, announcements, management, photo gallery, location map and donation (infaq) information.',
      tags: ['Python', 'Bilingual BM / EN', 'Responsive', 'PythonAnywhere'],
      art: 'masjid',
    },
    {
      title: 'HRMS: HR Management System',
      repo: 'hrms',
      aliases: ['hrms', 'hr-management-system', 'laravel-hrms', 'hr-system'],
      blurb: 'A complete HR system for a Malaysian SME: leave with approvals and calendar, employee directory with strict role-based privacy, attendance clock in/out, payroll with EPF, SOCSO, EIS and PCB, payslips, announcements, goals, recruitment and CSV/Excel reports.',
      tags: ['Laravel 11', 'Blade', 'Tailwind', 'Alpine.js', 'MySQL'],
      art: 'hr',
    },
    {
      title: 'Is a Degree Worth It in Malaysia?',
      repo: 'malaysia-wage-explorer',
      live: 'https://dan1elhak1m.github.io/malaysia-wage-explorer/',
      blurb: 'An interactive data story from official DOSM open data: what Malaysians earn by education, industry, job type and state. Numbers in the findings are calculated by code and refreshed monthly by a GitHub Action.',
      tags: ['Python', 'pandas', 'D3.js', 'GitHub Actions'],
      art: 'data',
    },
    {
      title: 'Malaysia Cost-of-Living Tracker',
      repo: 'malaysia-cost-of-living',
      blurb: 'When pump prices move, what happens to everything else? Fuel prices and CPI from 2017 analysed with SQLite window functions and pandas, with charts and findings regenerated on every run.',
      tags: ['SQL', 'pandas', 'matplotlib', 'SQLite'],
      art: 'data',
    },
    {
      title: 'MenuHub: QR menu hosting',
      repo: 'menuhub',
      aliases: ['menuhub', 'menu-hub', 'qr-menu'],
      blurb: 'Restaurants sign up, build a menu with photos and prices, drag to reorder, theme their page and download a QR code. Customers scan and order from a clean mobile menu. Includes an admin panel.',
      tags: ['PHP 8', 'MySQL / SQLite', 'JavaScript', 'No framework'],
      image: 'assets/img/menuhub.jpg',
    },
    {
      title: 'HR Employee Directory',
      repo: 'hr-employee-directory',
      aliases: ['hr-employee-directory', 'hr-directory', 'employee-directory'],
      blurb: 'A searchable staff directory with department and role filters, built to practise organised employee information. Plain HTML, CSS and JavaScript.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      image: 'assets/img/hr-directory.jpg',
    },
  ],
};
