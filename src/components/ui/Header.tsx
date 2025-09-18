"use client"
import Image from "next/image"
import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { motion, useScroll } from "framer-motion"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { SheetHeader, SheetTitle } from "@/components/ui/sheet"

const navigationItems = [
  { title: "Home", href: "/" },
  {
    title: "Our Solutions",
    href: "/solutions",
    items: [
      {
        title: "Seaports",
        href: "/solutions/seaports",
      },
      {
        title: "Airports",
        href: "/solutions/airports",
      },
      {
        title: "Mining",
        href: "/solutions/mining",
      },
      {
        title: "Automotive",
        href: "/solutions/automotive",
      },
      {
        title: "Manufacturing",
        href: "/solutions/manufacturing",
      }
    ],
  },
  { title: "About Us", href: "/about" },
  { title: "Careers", href: "/careers" },
  { title: "News", href: "/news" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setScrolled(latest > 10);
    });
    
    return () => {
      unsubscribe();
    };
  }, [scrollY]);

  return (
    <motion.header 
      className="w-full fixed top-0 z-50 font-sora"
      initial={{ backgroundColor: "rgba(255, 255, 255, 0)", borderBottomColor: "rgba(0, 0, 0, 0)" }}
      animate={{ 
        backgroundColor: scrolled ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0)",
        borderBottomWidth: "1px",
        borderBottomColor: scrolled ? "rgba(0, 0, 0, 0.1)" : "rgba(0, 0, 0, 0)"
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
            <Image 
              src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/roshai-logo.webp" 
              width={480} 
              height={148} 
              className="w-32"
              alt="RoshAi Company Logo"
              priority
            />
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {navigationItems.map((item) =>
              item.items ? (
                <NavigationMenuItem key={item.title}>
                  <NavigationMenuTrigger  onPointerMove={(event) => event.preventDefault()}
            onPointerLeave={(event) => event.preventDefault()} className="bg-transparent">{item.title}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="flex flex-col p-4 md:w-[500px] md:grid-cols-2 lg:w-[150px]">
                      {item.items.map((subItem) => (
                        <li key={subItem.title}>
                            <Link
                              href={subItem.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none bg-transparent no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none bg-transparent">{subItem.title}</div>
                            </Link>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={item.title}>
                    <NavigationMenuLink href={item.href} className={`${navigationMenuTriggerStyle()} bg-transparent hover:bg-transparent`}>
                      {item.title}
                    </NavigationMenuLink>
                </NavigationMenuItem>
              ),
            )}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="px-4 font-sora">
            <SheetHeader>
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-4 mt-8">
              {navigationItems.map((item) =>
                item.items ? (
                  <div key={item.title} className="space-y-3">
                    <div className="font-medium">{item.title}</div>
                    <div className="pl-4 space-y-2">
                      {item.items.map((subItem) => (
                        <Link
                          key={subItem.title}
                          href={subItem.href}
                          className="block text-muted-foreground hover:text-foreground"
                        >
                          {subItem.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link key={item.title} href={item.href} className="font-medium hover:text-primary">
                    {item.title}
                  </Link>
                ),
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  )
}

