This focuses on the technical side of the API.

```markdown
# Product Inventory API (Backend)

Built with Django REST Framework.

## Features
- RESTful API endpoints for Product management.
- Server-side validation (Negative price/stock prevention).
- CORS headers configured for React integration.

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/products/` | List all products |
| POST | `/api/products/` | Create a new product |
| GET | `/api/products/<id>/` | Get details of a product |
| PUT or PATCH | `/api/products/<id>/` | Update a product |
| DELETE | `/api/products/<id>/` | Delete a product |

## Requirements
- Python 3.x
- Django
- djangorestframework
- django-cors-headers