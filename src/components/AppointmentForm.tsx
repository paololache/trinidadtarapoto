import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

const SPECIALTIES = [
  "Cardiología", "Pediatría", "Ginecología", "Traumatología",
  "Dermatología", "Oftalmología", "Neurología", "Urología",
  "Gastroenterología", "Endocrinología", "Otorrinolaringología", "Psicología",
];

const TIME_SLOTS = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "14:00", "14:30", "15:00",
  "15:30", "16:00", "16:30", "17:00", "17:30", "18:00",
];

const formSchema = z.object({
  full_name: z.string().trim().min(3, "Mínimo 3 caracteres").max(100, "Máximo 100 caracteres"),
  email: z.string().trim().email("Correo inválido").max(255),
  phone: z
    .string()
    .trim()
    .min(7, "Teléfono inválido")
    .max(20, "Máximo 20 caracteres")
    .regex(/^[0-9+\s()-]+$/, "Solo números y símbolos válidos"),
  specialty: z.string().min(1, "Selecciona una especialidad"),
  preferred_date: z.date({ required_error: "Selecciona una fecha" }),
  preferred_time: z.string().min(1, "Selecciona un horario"),
  message: z.string().trim().max(1000, "Máximo 1000 caracteres").optional(),
});

type FormValues = z.infer<typeof formSchema>;

const AppointmentForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      specialty: "",
      preferred_time: "",
      message: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    const { error } = await supabase.from("appointments").insert({
      full_name: values.full_name,
      email: values.email,
      phone: values.phone,
      specialty: values.specialty,
      preferred_date: format(values.preferred_date, "yyyy-MM-dd"),
      preferred_time: values.preferred_time,
      message: values.message ?? null,
    });

    if (error) {
      console.error(error);
      toast.error("No se pudo enviar la solicitud", {
        description: "Por favor inténtalo nuevamente o llámanos al 942 868 247.",
      });
      return;
    }

    toast.success("¡Solicitud enviada!", {
      description: "Te contactaremos pronto para confirmar tu cita.",
    });
    setSubmitted(true);
    form.reset();
  };

  if (submitted) {
    return (
      <div className="text-center py-8 space-y-4">
        <div className="mx-auto h-14 w-14 rounded-full bg-primary/10 grid place-items-center">
          <CheckCircle2 className="h-7 w-7 text-primary" />
        </div>
        <h3 className="font-bold text-xl">¡Solicitud recibida!</h3>
        <p className="text-sm text-muted-foreground">
          Hemos recibido tu solicitud. Un asesor te contactará pronto para confirmar la cita.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)} className="rounded-xl">
          Solicitar otra cita
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
        <FormField
          control={form.control}
          name="full_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">Nombre completo</FormLabel>
              <FormControl>
                <Input placeholder="Nombre completo *" className="rounded-xl h-11" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Correo</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="Correo electrónico *" className="rounded-xl h-11" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Teléfono</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="Teléfono *" className="rounded-xl h-11" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="specialty"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">Especialidad</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue placeholder="Selecciona una especialidad *" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-popover z-50">
                  {SPECIALTIES.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormField
            control={form.control}
            name="preferred_date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel className="sr-only">Fecha</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          "rounded-xl h-11 justify-start text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="h-4 w-4" />
                        {field.value ? format(field.value, "PPP", { locale: es }) : "Fecha *"}
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-popover z-50" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => {
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        const max = new Date();
                        max.setMonth(max.getMonth() + 3);
                        return date < today || date > max;
                      }}
                      initialFocus
                      locale={es}
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferred_time"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Horario</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="rounded-xl h-11">
                      <SelectValue placeholder="Horario *" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-popover z-50 max-h-60">
                    {TIME_SLOTS.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">Motivo</FormLabel>
              <FormControl>
                <Textarea
                  rows={3}
                  placeholder="Describe brevemente el motivo (opcional)"
                  className="rounded-xl resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="w-full bg-gradient-hero rounded-xl h-11"
        >
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            "Enviar solicitud"
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Al enviar aceptas que te contactemos para confirmar tu cita.
        </p>
      </form>
    </Form>
  );
};

export default AppointmentForm;
