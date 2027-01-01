import type {InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes} from "react";

export function Input({className="", ...props}: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`ds-control ${className}`}/>;
}
export function Select({className="", ...props}: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`ds-control ${className}`}/>;
}
export function Textarea({className="", ...props}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`ds-control ds-control--multiline ${className}`}/>;
}
export function ChoiceInput({className="", ...props}: InputHTMLAttributes<HTMLInputElement> & {type:"checkbox"|"radio"}) {
  return <input {...props} className={`ds-choice-input ${className}`}/>;
}
