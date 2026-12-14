const Footer = () => {
  return (
    <footer className="mt-16 border-t">
      <div className="container flex flex-col gap-1 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <span>كورس إنجليزي مجاني، يعمل في المتصفح ويحفظ تقدمك على جهازك</span>
        <span className="shrink-0">
          من صنع{" "}
          <a
            href="https://tarekragab.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
          >
            <bdi>Tarek Ragab</bdi>
          </a>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
