import { toast as sonnerToast } from 'sonner';
import { CircleCheck } from 'lucide-react';
/** I recommend abstracting the toast function
 *  so that you can call it without having to use toast.custom everytime. */
interface ToastProps {
    id: string | number;
    title: string;
  } 
  
export function customToast(toast: Omit<ToastProps, 'id'>) {
  return sonnerToast.custom((id) => (
    <Toast
      id={id}
      title={toast.title}
    />
  ));
}
 
/** A fully custom toast that still maintains the animations and interactions. */
function Toast(props: ToastProps) {
  const { title } = props;
 
  return (
    <div className="flex rounded-lg bg-curious-blue shadow-lg ring-1 ring-black/5 w-full md:max-w-[364px] items-center p-4">
      <div className="flex flex-1 gap-2 items-center">
          <CircleCheck className='text-white' width={20} />
          <p className="text-sm font-medium text-white pb-0.75">{title}</p>
      </div>
    </div>
  );
}