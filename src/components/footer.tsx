export function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="container mx-auto py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} CyberGuard Learn. All rights reserved.</p>
      </div>
    </footer>
  );
}
