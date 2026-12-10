'use client';
import Image from 'next/image';
import { useId, useRef, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { UsersRound, X } from 'lucide-react';

export function GroupChat({ floating = false }: { floating?: boolean }) {
  const pathname = usePathname();
  return <GroupChatControl key={pathname} floating={floating} />;
}
function GroupChatControl({ floating }: { floating: boolean }) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 80, left: 16 });
  const [failed, setFailed] = useState(false);
  function cancelClose() {
    if (timer.current) clearTimeout(timer.current);
  }
  function locate() {
    const rect = button.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.min(264, window.innerWidth - 24);
    const height = Math.min(380, window.innerHeight - 24);
    setPosition({
      left: Math.max(
        12,
        Math.min(
          floating ? rect.left - width - 12 : rect.right - width,
          window.innerWidth - width - 12,
        ),
      ),
      top: Math.max(
        12,
        Math.min(
          floating
            ? window.innerWidth <= 1000
              ? rect.top - height - 12
              : rect.top - height / 2
            : rect.bottom + 12,
          window.innerHeight - height - 12,
        ),
      ),
    });
  }
  function scheduleClose() {
    cancelClose();
    timer.current = setTimeout(() => {
      if (
        !panel.current?.contains(document.activeElement) &&
        document.activeElement !== button.current
      )
        panel.current?.hidePopover();
    }, 180);
  }
  useEffect(() => {
    const close = () => panel.current?.hidePopover();
    window.addEventListener('resize', close);
    return () => {
      window.removeEventListener('resize', close);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  return (
    <>
      <button
        ref={button}
        type="button"
        className={floating ? 'media-float-trigger' : 'group-chat-trigger'}
        popoverTarget={id}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={() => {
          cancelClose();
          locate();
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') {
            cancelClose();
            locate();
            panel.current?.showPopover();
          }
        }}
        onPointerLeave={scheduleClose}
      >
        <UsersRound size={floating ? 20 : 16} strokeWidth={1.7} aria-hidden="true" />
        <span>{floating ? '加入微信群' : '交流群'}</span>
      </button>
      <div
        ref={panel}
        id={id}
        popover="auto"
        role="dialog"
        aria-labelledby={`${id}-title`}
        className="group-chat-panel"
        style={position}
        onPointerEnter={cancelClose}
        onPointerLeave={scheduleClose}
        onToggle={(event) => setOpen(event.newState === 'open')}
        onBeforeToggle={(event) => {
          if (event.newState === 'closed' && event.currentTarget.contains(document.activeElement))
            button.current?.focus({ preventScroll: true });
        }}
      >
        <div className="group-chat-heading">
          <strong id={`${id}-title`}>FDE 微信交流群</strong>
          <button
            type="button"
            aria-label="关闭微信群二维码"
            popoverTarget={id}
            popoverTargetAction="hide"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        {failed ? (
          <p role="status">二维码暂时无法加载，请刷新重试。</p>
        ) : (
          <Image
            src="/marketing/wechat-group-20261210.jpg"
            alt="FDE 微信交流群二维码"
            width={815}
            height={804}
            unoptimized
            onError={() => setFailed(true)}
          />
        )}
        <small>WECHAT GROUP</small>
        <p>微信扫码加入交流群</p>
      </div>
    </>
  );
}
