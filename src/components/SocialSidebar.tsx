import React from 'react'
import {
    IconBrandGithub,
    IconBrandX,
    IconBrandLinkedin
} from "@tabler/icons-react";
import { FloatingDock } from "@/components/ui/floating-dock";

export default function SocialSidebar() {
    const links = [
        {
            title: "LinkedIn",
            icon: (
                <IconBrandLinkedin className="h-full w-full text-neutral-500 dark:text-neutral-300" />
            ),
            href: "#",
        },
        {
            title: "Twitter",
            icon: (
                <IconBrandX className="h-full w-full text-neutral-500 dark:text-neutral-300" />
            ),
            href: "#",
        },
        {
            title: "GitHub",
            icon: (
                <IconBrandGithub className="h-full w-full text-neutral-500 dark:text-neutral-300" />
            ),
            href: "#",
        },
    ];
    return (
        <div className="flex items-center justify-center h-[35rem] w-full">
            <FloatingDock
                items={links}
            />
        </div>
    );
}
