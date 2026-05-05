'use client';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ExternalLink, Settings } from 'lucide-react';
import * as React from 'react';

export type ApiSettingsValue = {
    apiKey: string;
    baseURL: string;
};

type ApiSettingsProps = {
    value: ApiSettingsValue;
    onChange: (value: ApiSettingsValue) => void;
};

const STORAGE_KEY = 'gptImagePlaygroundApiSettings';
const DEFAULT_BASE_URL = 'https://rotree.cloud/v1';
const API_KEY_URL = 'https://rotree.cloud/keys';

export function loadApiSettings(): ApiSettingsValue {
    if (typeof window === 'undefined') {
        return { apiKey: '', baseURL: DEFAULT_BASE_URL };
    }

    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return { apiKey: '', baseURL: DEFAULT_BASE_URL };
        const parsed = JSON.parse(raw) as Partial<ApiSettingsValue>;
        return {
            apiKey: parsed.apiKey || '',
            baseURL: parsed.baseURL || DEFAULT_BASE_URL
        };
    } catch {
        return { apiKey: '', baseURL: DEFAULT_BASE_URL };
    }
}

export function ApiSettings({ value, onChange }: ApiSettingsProps) {
    const [isOpen, setIsOpen] = React.useState(false);
    const [draft, setDraft] = React.useState<ApiSettingsValue>(value);

    React.useEffect(() => {
        setDraft(value);
    }, [value]);

    const save = () => {
        const normalized = {
            apiKey: draft.apiKey.trim(),
            baseURL: (draft.baseURL.trim() || DEFAULT_BASE_URL).replace(/\/$/, '')
        };
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
        onChange(normalized);
        setIsOpen(false);
    };

    const clear = () => {
        const empty = { apiKey: '', baseURL: DEFAULT_BASE_URL };
        window.localStorage.removeItem(STORAGE_KEY);
        setDraft(empty);
        onChange(empty);
    };

    return (
        <>
            <Button
                type='button'
                variant='outline'
                size='sm'
                className='fixed top-16 right-4 z-50 h-9 rounded-full border-white/15 bg-black/80 px-3 text-xs text-white/80 shadow-lg backdrop-blur hover:bg-white/10 hover:text-white'
                onClick={() => setIsOpen(true)}>
                <Settings className='mr-1.5 h-3.5 w-3.5' />
                API Settings
            </Button>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className='border-white/20 bg-black text-white sm:max-w-[520px]'>
                    <DialogHeader>
                        <DialogTitle className='text-white'>API Settings</DialogTitle>
                        <DialogDescription className='text-white/60'>
                            Configure API Key and Base URL in the browser. These values are stored only in this browser.
                        </DialogDescription>
                    </DialogHeader>

                    <div className='grid gap-4 py-3'>
                        <div className='grid gap-2'>
                            <div className='flex items-center justify-between gap-3'>
                                <Label htmlFor='api-key-input' className='text-white'>
                                    API Key
                                </Label>
                                <a
                                    href={API_KEY_URL}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='inline-flex items-center gap-1 text-xs text-blue-300 hover:text-blue-200 hover:underline'>
                                    Get API Key
                                    <ExternalLink className='h-3 w-3' />
                                </a>
                            </div>
                            <Input
                                id='api-key-input'
                                type='password'
                                autoComplete='off'
                                placeholder='sk-...'
                                value={draft.apiKey}
                                onChange={(event) => setDraft((prev) => ({ ...prev, apiKey: event.target.value }))}
                                className='border-white/20 bg-black text-white placeholder:text-white/40 focus:border-white/50 focus:ring-white/50'
                            />
                        </div>
                        <div className='grid gap-2'>
                            <Label htmlFor='api-base-url-input' className='text-white'>
                                API Base URL
                            </Label>
                            <Input
                                id='api-base-url-input'
                                type='url'
                                placeholder={DEFAULT_BASE_URL}
                                value={draft.baseURL}
                                onChange={(event) => setDraft((prev) => ({ ...prev, baseURL: event.target.value }))}
                                className='border-white/20 bg-black text-white placeholder:text-white/40 focus:border-white/50 focus:ring-white/50'
                            />
                            <p className='text-xs text-white/50'>
                                Default: https://rotree.cloud/v1
                            </p>
                        </div>
                    </div>

                    <DialogFooter className='gap-2 sm:justify-end'>
                        <Button
                            type='button'
                            variant='outline'
                            size='sm'
                            className='border-white/20 text-white/80 hover:bg-white/10 hover:text-white'
                            onClick={clear}>
                            Clear
                        </Button>
                        <Button
                            type='button'
                            size='sm'
                            className='bg-white text-black hover:bg-white/90'
                            onClick={save}>
                            Save Settings
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
