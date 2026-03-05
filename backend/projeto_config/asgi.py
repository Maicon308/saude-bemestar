"""
ASGI config for projeto_config project.
"""

import os

from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'projeto_config.settings')

application = get_asgi_application()
