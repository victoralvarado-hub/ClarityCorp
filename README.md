# ClarityCorp

An early personal project exploring how different businesses could manage companies, branches, staff and customers through one platform. It informed my later work on KaleidoApp.

## Code to explore

- [Core models](backend/Claritycorp_Core/models.py) and [REST views](backend/Claritycorp_Core/views.py) define the business entities and API operations.
- [Router](backend/ClaritycorpRestCore/urls.py) registers resources with Django REST Framework.
- [Mobile forms](mobile/src/pages/empresas) show how the Ionic client collects company and contact details. [API services](mobile/src/providers) handle HTTP requests.

## Scope

These are historical source snapshots from separate development iterations. The Django/MySQL backend and Ionic 3/Angular client were not verified together. The mobile client started from the Ionic Super Starter, whose [license](mobile/LICENSE) is included. Sample assets, local credentials, deployment settings and database contents are omitted.

The backend reads DJANGO_SECRET_KEY, DB_NAME, DB_USER, DB_PASSWORD and DB_HOST from the environment. The mobile API points to localhost. These legacy dependencies and authentication patterns need review before any deployment. This archive is for code review only.
