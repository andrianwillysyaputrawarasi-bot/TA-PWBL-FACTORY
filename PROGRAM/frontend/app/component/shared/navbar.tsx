'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, usePathname } from 'next/navigation';
import {
  Search, Tag, ChevronDown, User, LogOut, Loader2, Menu, X, Ticket,
} from 'lucide-react';
import LoginCard, { type AuthUser } from '../auth/LoginCard';
import TravelGehLogo from '../TravelGehLogo';