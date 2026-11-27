import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { ToolbarModule } from "primeng/toolbar";

@Component({
	selector: "app-title",
	template: `
		<p-toolbar>
			<span>{{ title() }}</span>
		</p-toolbar>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [ToolbarModule]
})
export class TitleComponent {
	title = input<string>("");
}
