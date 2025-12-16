import {Button} from "@/components/ui/button.jsx"
import {Input} from "@/components/ui/input.jsx"
export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans bg-gradient-to-r from-violet-700 via-indigo-700 to-indigo-800">
      <div className="h-200 w-150 rounded-2xl bg-gradient-to-br from-cyan-300 via-emerald-200 to-indigo-900 flex justify-center">
        <div className="flex mt-10">
          <Input/>
        </div>
      </div>
    </div>
  );
}