"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { useModalStore } from "@/hooks/use-modal-store";

const formSchema = z.object({
  name: z.string().min(3, {
    message: "O nome deve ter pelo menos 3 caracteres.",
  }),
  email: z.string().email("Introduza um email válido."),
  message: z.string().min(10, {
    message: "Escreva uma mensagem um pouco mais detalhada.",
  }),
  social: z.string().url("Introduza um link válido.").optional().or(z.literal("")),
});

export function ContactForm() {
  const storeModal = useModalStore();

  // const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      social: "",
    },
  });

  // Without a Web3Forms key, fall back to opening the visitor's email client.
  function openMailFallback(values: z.infer<typeof formSchema>) {
    const subject = encodeURIComponent(`Contacto via portfólio: ${values.name}`);
    const body = encodeURIComponent(
      `${values.message}\n\n${values.name}\n${values.email}${
        values.social ? `\n${values.social}` : ""
      }`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      openMailFallback(values);
      return;
    }

    try {
      // Web3Forms sends the message straight to the site owner's inbox.
      // FormData keeps this a "simple" request: no CORS preflight.
      const data = new FormData();
      data.append("access_key", accessKey);
      data.append("subject", `Novo contacto pelo portfólio: ${values.name}`);
      data.append("from_name", "Portfólio Nelson Bravo");
      data.append("replyto", values.email);
      data.append("name", values.name);
      data.append("email", values.email);
      data.append("message", values.message);
      if (values.social) data.append("website", values.social);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result?.success) {
        form.reset();
        storeModal.onOpen({
          title: "Obrigado!",
          description:
            "A sua mensagem foi recebida. Agradeço o contacto e responderei brevemente.",
          icon: Icons.successAnimated,
        });
      } else {
        openMailFallback(values);
      }
    } catch (err) {
      openMailFallback(values);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 min-w-full"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome</FormLabel>
              <FormControl>
                <Input placeholder="O seu nome" {...field} />
              </FormControl>
              {/* <FormDescription>
                                This is your public display name.
                            </FormDescription> */}
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="nome@empresa.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mensagem</FormLabel>
              <FormControl>
                <Textarea rows={6} placeholder="Conte-me sobre o seu projeto…" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="social"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Website / LinkedIn (opcional)</FormLabel>
              <FormControl>
                <Input placeholder="https://" {...field} />
              </FormControl>
              {/* <FormDescription>
                                This is your public display name.
                            </FormDescription> */}
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" size="lg" className="w-full rounded-full sm:w-auto sm:px-8" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "A enviar…" : "Enviar mensagem"}
          <Icons.arrowRight className="ml-2 h-4 w-4" />
        </Button>
      </form>
    </Form>
  );
}
