import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-4xl font-bold">ghost AI</h1>
        <Button>Click me</Button>
        <Card>Hello</Card>
      </div>
    </div>
  );

}
