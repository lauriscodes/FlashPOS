import { Component, inject, signal } from "@angular/core";
import { TitleService } from "./title.service";
import { toSignal } from "@angular/core/rxjs-interop";
import { map } from "rxjs";
import { Data } from "./data";
import { Item } from "./item";
import { Menubar } from "primeng/menubar";
import { OverlayBadge } from "primeng/overlaybadge";
import { Cart } from "./cart/cart";
import { TitleComponent } from "./title.component";

@Component({
	selector: "app-root",
	imports: [Menubar, OverlayBadge, Cart, TitleComponent],
	templateUrl: "./app.html",
	styleUrl: "./app.scss"
})
export class App {
	readonly items = signal<Item[]>([]);
	readonly selectedItems = signal<Item[]>([]);
	readonly isCartVisible = signal(false);
	private readonly chapterTitleService = inject(TitleService);
	protected readonly title = this.chapterTitleService.title;
	private data = inject(Data);
	readonly categories = toSignal(
		this.data.getCategories().pipe(
			map((categories) =>
				categories.map((cat) => {
					return {
						id: cat.id,
						label: cat.name,
						command: () => this.getItemsByCategory(cat.id)
					};
				})
			)
		)
	);

	constructor() {
		this.chapterTitleService.setTitle("Flash POS");
	}

	addToCart(item: Item) {
		this.selectedItems.update((items) => [...items, item]);
	}

	clear() {
		this.selectedItems.update(() => []);
		this.isCartVisible.set(false);
	}

	private getItemsByCategory(category: string) {
		this.data.getItems(category).subscribe((items) => {
			this.items.set(items);
		});
	}
}
