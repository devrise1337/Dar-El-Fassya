#!/usr/bin/env python3
"""
Serveur HTTP simple pour Dar El Fassya
Serveur de développement local avec support CORS et gestion des fichiers statiques
"""

import http.server
import socketserver
import os
import mimetypes
from urllib.parse import urlparse
import datetime

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Gestionnaire HTTP personnalisé avec support CORS et cache"""
    
    def end_headers(self):
        # Headers CORS
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        
        # Headers de cache pour les fichiers statiques
        if self.path.endswith(('.css', '.js', '.jpg', '.jpeg', '.png', '.gif', '.ico', '.svg', '.woff', '.woff2', '.ttf', '.eot')):
            self.send_header('Cache-Control', 'public, max-age=86400')  # 1 jour
        elif self.path.endswith(('.mp4', '.webm', '.ogg')):
            self.send_header('Cache-Control', 'public, max-age=604800')  # 1 semaine
        else:
            self.send_header('Cache-Control', 'no-cache, must-revalidate')
        
        # Headers de sécurité
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('X-Frame-Options', 'DENY')
        self.send_header('X-XSS-Protection', '1; mode=block')
        
        super().end_headers()
    
    def do_OPTIONS(self):
        """Gestion des requêtes OPTIONS pour CORS"""
        self.send_response(200)
        self.end_headers()
    
    def do_GET(self):
        """Gestion des requêtes GET avec redirection pour les routes SPA"""
        parsed_path = urlparse(self.path)
        path = parsed_path.path
        
        # Redirection vers index.html pour les routes qui ne correspondent pas à des fichiers
        if not os.path.exists(self.translate_path(path)) and not path.startswith('/api/'):
            if not any(path.endswith(ext) for ext in ['.css', '.js', '.jpg', '.jpeg', '.png', '.gif', '.ico', '.svg', '.mp4', '.webm', '.ogg', '.woff', '.woff2', '.ttf', '.eot']):
                self.path = '/index.html'
        
        return super().do_GET()
    
    def log_message(self, format, *args):
        """Logging personnalisé avec timestamp"""
        timestamp = datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        print(f"[{timestamp}] {format % args}")

def run_server(port=8000, directory=None):
    """Lance le serveur HTTP"""
    if directory:
        os.chdir(directory)
    
    # Configuration du serveur
    handler = CustomHTTPRequestHandler
    
    try:
        with socketserver.TCPServer(("", port), handler) as httpd:
            server_address = httpd.server_address
            print(f"\n🌟 Serveur Dar El Fassya démarré avec succès!")
            print(f"📍 Adresse: http://localhost:{port}")
            print(f"📁 Répertoire: {os.getcwd()}")
            print(f"⏰ Démarré le: {datetime.datetime.now().strftime('%Y-%m-%d à %H:%M:%S')}")
            print(f"\n🚀 Ouvrez votre navigateur et visitez: http://localhost:{port}")
            print(f"🛑 Pour arrêter le serveur, appuyez sur Ctrl+C\n")
            
            # Démarrage du serveur
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n\n🛑 Serveur arrêté par l'utilisateur")
    except OSError as e:
        if e.errno == 10048:  # Port déjà utilisé sur Windows
            print(f"\n❌ Erreur: Le port {port} est déjà utilisé.")
            print(f"💡 Essayez avec un autre port: python server.py --port {port + 1}")
        else:
            print(f"\n❌ Erreur lors du démarrage du serveur: {e}")
    except Exception as e:
        print(f"\n❌ Erreur inattendue: {e}")

if __name__ == "__main__":
    import argparse
    
    # Configuration des arguments de ligne de commande
    parser = argparse.ArgumentParser(description='Serveur HTTP pour Dar El Fassya')
    parser.add_argument('--port', '-p', type=int, default=8000, help='Port du serveur (défaut: 8000)')
    parser.add_argument('--directory', '-d', type=str, help='Répertoire à servir (défaut: répertoire courant)')
    
    args = parser.parse_args()
    
    # Lancement du serveur
    run_server(port=args.port, directory=args.directory)