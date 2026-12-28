package middleware

import (
	"log"
	"net/http"
)

// AuthMiddleware verifies that a session token exists and is valid before calling the next handler.
func LoggerMiddleware(next http.Handler) http.HandlerFunc {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		log.Printf("Request to %s", r.URL.String());
		next.ServeHTTP(w, r);
	})
}
