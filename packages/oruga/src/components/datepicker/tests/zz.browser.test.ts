import { expect, test } from "vitest";
import { render } from "vitest-browser-vue";
import { defineComponent, h, ref, shallowRef } from "vue";
import ODatepicker from "@/components/datepicker/Datepicker.vue";

for (const [name, make, initial, expected] of [
    ["ref undefined", ref, undefined, [2, 4]],
    ["ref empty", ref, [], [2, 4]],
    ["shallowRef array", shallowRef, [new Date(2024, 0, 1)], [0, 2, 4]],
] as const) {
    test(`v-model month multiple: ${name}`, async () => {
        const value = (make as typeof ref)<any>(initial);
        let updates = 0;
        render(
            defineComponent(() => () =>
                h(ODatepicker as any, {
                    type: "month",
                    multiple: true,
                    inline: true,
                    focusedDate: new Date(2024, 0, 1),
                    modelValue: value.value,
                    "onUpdate:modelValue": (v: any) => {
                        updates++;
                        value.value = v;
                    },
                }),
            ),
        );
        const cells = () =>
            document.querySelectorAll<HTMLElement>(
                ".o-datepicker__month__cell",
            );
        for (const i of [2, 4]) {
            cells()[i].click();
            await new Promise((r) => setTimeout(r, 50));
        }
        const selected = [...cells()].flatMap((c, i) =>
            c.classList.contains("o-datepicker__month__cell--selected")
                ? [i]
                : [],
        );
        expect({
            updates,
            value: value.value?.map((d: Date) => d.getMonth()),
            selected,
        }).toEqual({ updates: 2, value: expected, selected: expected });
    });
}
