import { ContactForm } from './contact-form';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">
          Get In Touch
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          We'd love to hear from you!
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
