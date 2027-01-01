import type { Query } from "@/lib/search";

type Props = {
  initial: Query;
  /** Say "natural" in each option, for places where the label is hidden. */
  selfExplaining?: boolean;
  /** Ties the selects to a form elsewhere on the page. */
  form?: string;
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
};

export function FilterSelects({ initial, selfExplaining = false, form, onChange }: Props) {
  const suffix = selfExplaining ? " natural" : "";
  return (
    <>
      <label>
        <span>Natural fibre</span>
        <select name="fibre" form={form} defaultValue={initial.fibre} onChange={onChange}>
          <option value="60">{`At least 60%${suffix}`}</option>
          <option value="80">{`At least 80%${suffix}`}</option>
          <option value="100">{selfExplaining ? "100% natural" : "100% only"}</option>
        </select>
      </label>
      <label>
        <span>Price per piece</span>
        <select name="price" form={form} defaultValue={initial.price} onChange={onChange}>
          <option value="2500">Up to ₹2,500</option>
          <option value="5000">Up to ₹5,000</option>
          <option value="10000">Up to ₹10,000</option>
          <option value="any">Any price</option>
        </select>
      </label>
    </>
  );
}
