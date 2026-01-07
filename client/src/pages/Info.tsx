import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, ExternalLink, AlertCircle, User } from "lucide-react";

export default function Info() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
        
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-primary font-display">Special Election Guide</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about the Frisco City Council Place 1 Special Election.
          </p>
        </div>

        {/* Why this election? */}
        <Card className="bg-primary text-primary-foreground border-none overflow-hidden relative">
           <div className="absolute top-0 right-0 p-12 opacity-10">
             <AlertCircle className="w-64 h-64" />
           </div>
           <CardContent className="p-8 md:p-10 relative z-10">
             <h2 className="text-2xl font-bold mb-4 font-display">Why are we voting?</h2>
             <p className="text-lg leading-relaxed opacity-90">
               This special election was triggered to fill the vacancy for <strong>City Council Place 1</strong>. 
               The former council member, John Keating, resigned in October 2025 to run for Mayor. 
               The winner of this election will serve the remainder of the term through May 2027.
             </p>
           </CardContent>
        </Card>

        {/* Key Dates Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-l-4 border-l-accent">
            <CardContent className="p-6 flex items-start space-x-4">
              <div className="bg-accent/10 p-3 rounded-full text-accent mt-1">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Early Voting</h3>
                <p className="font-semibold text-primary">Jan 14 – Jan 27, 2026</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Vote at any Collin County polling location. Avoid the lines by going early!
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-primary">
            <CardContent className="p-6 flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Election Day</h3>
                <p className="font-semibold text-primary">Saturday, Jan 31, 2026</p>
                <p className="text-sm text-muted-foreground mt-2">
                  7:00 AM – 7:00 PM. You must vote at your assigned precinct or designated vote centers.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Candidates Section */}
        <div className="space-y-6 mt-12">
          <h2 className="text-3xl font-bold text-center font-display">The Candidates</h2>
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Candidate 1 */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Mark Piland</h3>
                    <p className="text-sm text-muted-foreground">Former Frisco Fire Chief</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-foreground/80 list-disc list-inside">
                  <li>40+ years in local government</li>
                  <li>Focus: Public Safety & Transparency</li>
                  <li>Resident for 10+ years</li>
                </ul>
              </CardContent>
            </Card>

            {/* Candidate 2 */}
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Ann Anderson</h3>
                    <p className="text-sm text-muted-foreground">Community Volunteer</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-foreground/80 list-disc list-inside">
                  <li>20-year Frisco resident</li>
                  <li>Former PTA President</li>
                  <li>Focus: Inclusion & Education Support</li>
                </ul>
              </CardContent>
            </Card>

          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid sm:grid-cols-2 gap-4 pt-8">
           <Button 
            variant="outline" 
            className="h-14 text-lg border-2"
            onClick={() => window.open('https://www.collincountytx.gov/Elections', '_blank')}
           >
             <MapPin className="mr-2 w-5 h-5" />
             Find Polling Place
           </Button>
           <Button 
            className="h-14 text-lg bg-primary hover:bg-primary/90"
            onClick={() => window.open('https://www.friscotexas.gov/1760/January-31-2026-Special-Election', '_blank')}
           >
             <ExternalLink className="mr-2 w-5 h-5" />
             Official City Info
           </Button>
        </div>

      </div>
    </Layout>
  );
}
