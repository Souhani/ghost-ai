"use client";

import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      className={`fixed left-0 top-12 z-40 flex h-[calc(100vh-3rem)] w-64 flex-col border-r border-border-default bg-bg-surface transition-transform duration-200 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between border-b border-border-default px-4 py-3">
        <span className="text-sm font-medium text-text-primary">Projects</span>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-6 w-6 text-text-muted hover:text-text-primary"
        >
          <X className="h-3.5 w-3.5" />
        </Button>
      </div>

      <Tabs defaultValue="my-projects" className="flex flex-1 flex-col overflow-hidden">
        <TabsList className="mx-4 mt-3 w-[calc(100%-2rem)]">
          <TabsTrigger value="my-projects" className="flex-1 text-xs">
            My Projects
          </TabsTrigger>
          <TabsTrigger value="shared" className="flex-1 text-xs">
            Shared
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="my-projects"
          className="flex flex-1 items-center justify-center px-4"
        >
          <p className="text-xs text-text-faint">No projects yet</p>
        </TabsContent>

        <TabsContent
          value="shared"
          className="flex flex-1 items-center justify-center px-4"
        >
          <p className="text-xs text-text-faint">No shared projects</p>
        </TabsContent>
      </Tabs>

      <div className="border-t border-border-default p-4">
        <Button className="w-full gap-2" size="sm">
          <Plus className="h-3.5 w-3.5" />
          New Project
        </Button>
      </div>
    </aside>
  );
}
