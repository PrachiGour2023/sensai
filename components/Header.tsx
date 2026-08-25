import React from 'react'
import { Show, SignedIn, SignIn, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import { BookOpenCheck, ChevronDown, FilePlus, LayoutDashboard, SquarePen, StarIcon } from 'lucide-react'
import { Button } from './ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu'

const Header = () => {
    return (
        <header className='fixed top-0 w-full border-b supports-[backdrop-filter]:bg-background/60 z-50 bg-background/80 backdrop-blur-md'>
            <nav className='container mx-auto flex justify-between items-center h-16 px-5'>
                <Link href={'/'}>
                    <Image src='/sensai_logo.png' alt='sensai' width={200} height={50} />
                </Link>

                <div className='space-x-2'>
                    <Link href={'/dashboard'}>
                        <Button>
                            <LayoutDashboard className='h-4 w-4' />
                            <span className='hidden md:block'>
                                Industry Insights

                            </span>
                        </Button>
                    </Link>
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <Button>
                                <StarIcon className='h-4 w-4' />
                                <span className='hidden md:block'>
                                    Growth Tools

                                </span>
                                <ChevronDown className='h-4 w-4' />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuGroup>
                                <DropdownMenuItem>
                                    <FilePlus />
                                    <Link href={'/resume-maker'}>
                                        Build Resume
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <SquarePen />
                                    <Link href={'/cover-letter'}>
                                        Cover Letter
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <BookOpenCheck />
                                    <Link href={'/interview-prep'}>
                                        Interview Prep
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

            </nav>
            {/* <Show when="signed-out">
                <SignInButton />
                <SignUpButton>
                    <button className="bg-purple-700 text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                        Sign Up
                    </button>
                </SignUpButton>
            </Show>
            <Show when="signed-in">
                <UserButton />
            </Show> */}
        </header>
    )
}

export default Header