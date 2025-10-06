'use client';

import React, { useState } from 'react';
import { DialogContent, DialogTitle, Dialog } from '../../ui/dialog';
import { Title } from '../title';
import { Button, Input } from '../../ui';
import { Github } from 'lucide-react';

type Props = {
  open: boolean;
  onClose: () => void;
};

export const AuthModal: React.FC<Props> = ({ open, onClose }) => {
  const [mode, setMode] = useState<'Log in' | 'Sign in'>('Log in');
  const handleClose = () => {
    onClose();
  };
  const changeMode = () => {
    setMode(mode === 'Log in' ? 'Sign in' : 'Log in');
  };
  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogTitle className="hidden" />
      <DialogContent className="w-[450px] bg-white p-10">
        <div className="flex flex-col w-full gap-8">
          <Title text={mode} size="md" />
          {mode === 'Log in' ? (
            <form className="flex flex-col gap-2">
              <Input placeholder="E-Mail" />
              <Input placeholder="Password" />
            </form>
          ) : (
            <form className="flex flex-col gap-2">
              <Input placeholder="Name" />
              <Input placeholder="E-Mail" />
              <Input placeholder="Password" />
              <Input placeholder="Confirm Password" />
            </form>
          )}
          <div className="flex flex-col w-full items-center gap-6">
            <div className="w-full">
              <Button className="text-white w-full">
                {mode === 'Log in' ? 'Log in' : 'Sign in'}
              </Button>
            </div>
            <div className="flex flex-col items-center gap-2 w-full">
              <div className="text-zinc-500 text-[12px]">
                Other ways to log in
              </div>
              <div className="flex justify-center gap-2 w-full">
                <Button className="w-full" variant={'outline'}>
                  {'Google'}
                </Button>
                <Button className="w-full" variant={'outline'}>
                  {'Github'}
                  <Github />
                </Button>
              </div>
            </div>
          </div>
          <button
            onClick={changeMode}
            className="text-[12px] text-sky-500 self-start"
          >
            {mode === 'Log in' ? 'I have no an account' : 'I have an account'}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
