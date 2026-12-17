'use client'

import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'
import { ChevronDown } from 'lucide-react'
import { Fragment } from 'react'
import { GrowingUnderline } from '~/components/ui/growing-underline'
import { Link } from '~/components/ui/link'
import { MORE_NAV_LINKS } from '~/data/navigation'

export function MoreLinks() {
  return (
    <div className="flex items-center">
      <Menu as="div" className="relative inline-block text-left">
        <MenuButton aria-label="More links" className="px-3 py-1 font-medium">
          <GrowingUnderline data-umami-event="nav-more-links" className="flex items-center gap-1">
            <span>Mais</span>
            <ChevronDown strokeWidth={1.5} size={20} />
          </GrowingUnderline>
        </MenuButton>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <MenuItems className="absolute right-0 z-50 mt-2 w-44 origin-top-right translate-x-[calc(50%-42px)] rounded-sm border border-neutral-200 bg-white focus:outline-none dark:border-zinc-800 dark:bg-dark">
            <div className="flex flex-col p-1.5">
              {MORE_NAV_LINKS.map(({ href, title }) => (
                <MenuItem key={href} as="div">
                  {({ close }) => (
                    <Link href={href} className="block px-3 py-2 font-medium" onClick={close}>
                      <GrowingUnderline data-umami-event={`nav-more-${href.replace(/[/#]/g, '')}`}>
                        {title}
                      </GrowingUnderline>
                    </Link>
                  )}
                </MenuItem>
              ))}
            </div>
          </MenuItems>
        </Transition>
      </Menu>
    </div>
  )
}
