import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateVote } from "@/hooks/use-votes";
import { insertVoteSchema, INSTITUTIONS, VOTE_STATUS } from "@shared/schema";
import { AgeVerification } from "@/components/AgeVerification";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, CheckCircle2, MapPin, CalendarDays } from "lucide-react";
import { useLocation } from "wouter";

// Extend schema for form validation
const formSchema = insertVoteSchema.extend({
  ageVerified: z.literal(true, {
    errorMap: () => ({ message: "You must be 18+ to participate" }),
  }),
});

export default function Home() {
  const [verified, setVerified] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const createVote = useCreateVote();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ageVerified: true,
      institution: undefined,
      voteStatus: undefined,
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    createVote.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Vote Recorded!",
          description: "Thank you for participating in the youth vote count.",
          variant: "default",
        });
        setLocation("/stats");
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  return (
    <Layout>
      <AgeVerification open={!verified} onVerified={() => setVerified(true)} />

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left Column: Context/Hero */}
        <div className="space-y-8 animate-in slide-in-from-left-4 duration-500">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
               <CalendarDays className="w-4 h-4" />
               <span>Jan 31, 2026 Special Election</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-primary font-display mb-4 leading-tight">
              Does Frisco's Youth <br/>
              <span className="text-accent">Show Up?</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We're tracking student voter turnout across Frisco high schools and colleges. 
              Tell us your status and help your school top the leaderboard.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="bg-white p-4 rounded-xl shadow-sm border border-border">
               <div className="text-primary font-bold text-lg mb-1">Make Impact</div>
               <p className="text-sm text-muted-foreground">City Council decisions affect parks, roads, and local laws directly.</p>
             </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-border">
               <div className="text-primary font-bold text-lg mb-1">Represent</div>
               <p className="text-sm text-muted-foreground">Show that students are an active, engaged voting bloc.</p>
             </div>
          </div>
        </div>

        {/* Right Column: Survey Form */}
        <div className="animate-in slide-in-from-right-4 duration-500 delay-150">
          <Card className="border-t-4 border-t-accent shadow-xl shadow-black/5 overflow-hidden">
            <CardHeader className="bg-muted/30 pb-6 border-b border-border/50">
              <CardTitle className="text-2xl font-bold">Voter Pulse Check</CardTitle>
              <CardDescription>
                Anonymous participation survey. No candidate data collected.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  {/* Institution Select */}
                  <FormField
                    control={form.control}
                    name="institution"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-semibold">Which school do you attend?</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 text-base bg-background/50">
                              <SelectValue placeholder="Select your institution" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="max-h-[300px]">
                            {INSTITUTIONS.map((school) => (
                              <SelectItem key={school} value={school} className="py-3 cursor-pointer">
                                {school}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Vote Status Radio */}
                  <FormField
                    control={form.control}
                    name="voteStatus"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel className="text-base font-semibold">What is your voting plan?</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                          >
                            {VOTE_STATUS.map((status) => (
                              <FormItem key={status} className="flex items-center space-x-3 space-y-0 p-3 rounded-lg border border-transparent hover:bg-muted/50 hover:border-border transition-colors cursor-pointer">
                                <FormControl>
                                  <RadioGroupItem value={status} />
                                </FormControl>
                                <FormLabel className="font-normal flex-1 cursor-pointer text-base">
                                  {status}
                                </FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    disabled={createVote.isPending || !form.formState.isValid}
                    className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
                  >
                    {createVote.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Survey"
                    )}
                  </Button>
                  
                  <p className="text-xs text-center text-muted-foreground mt-4">
                    By submitting, you confirm you are a resident eligible to vote in this election.
                  </p>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
