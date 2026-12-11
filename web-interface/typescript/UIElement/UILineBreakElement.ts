/**
 * Inserts a line break into the flow of the group elements.
 * The elements which follow are placed on a new line.
 */
class UILineBreakElement extends AUIElement {
	constructor(parent: UIGroupElement) {
		super(UIElementType.LineBreak, '', parent);
	}

	getDomRootElement() : HTMLElement {
		return HTML.CreateBrElement();
	}

	override setPathValue(path: string[], newValue: ValueWrapper) : void {
		// A line break has no value
	}

	override setReadOnly(readOnly: boolean) : void {
		// Does not have any effect there
	}
}