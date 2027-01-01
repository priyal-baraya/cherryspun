import type { Query } from "@/lib/search";

type Props = {
  initial: Query;
  /** Ties the select to a form elsewhere on the page. */
  form?: string;
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
};

export function PriceSelect({ initial, form, onChange }: Props) {
  return (
    <label>
      <span>Price per piece</span>
      <select name="price" form={form} defaultValue={initial.price} onChange={onChange}>
        <option value="2500">Up to ₹2,500</option>
        <option value="5000">Up to ₹5,000</option>
        <option value="10000">Up to ₹10,000</option>
        <option value="any">Any price</option>
      </select>
    </label>
  );
}
