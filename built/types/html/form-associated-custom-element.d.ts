/**
 * The attributes of [form-associated custom elements](https://html.spec.whatwg.org/multipage/custom-elements.html#form-associated-custom-element), beside the global ones
 */
export interface StandardFormAssociatedCustomElementAttributes {
  /**
   * Whether the form control is disabled
   *
   * **Type**: [Boolean attribute](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#boolean-attribute)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#attr-fe-disabled
   */
  "disabled"?: boolean | "" | "disabled",
  /**
   * Associates the element with a [`form`](https://html.spec.whatwg.org/multipage/forms.html#the-form-element) element
   *
   * **Type**: [ID](https://dom.spec.whatwg.org/#concept-id)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#attr-fae-form
   */
  "form"?: string,
  /**
   * Name of the element to use for [form submission](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#form-submission-2) and in the [`form.elements`](https://html.spec.whatwg.org/multipage/forms.html#dom-form-elements) API
   *
   * **Type**: [Text](https://html.spec.whatwg.org/multipage/dom.html#attribute-text)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#attr-fe-name
   */
  "name"?: string,
  /**
   * Affects [`willValidate`](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#dom-elementinternals-willvalidate), plus any behavior added by the custom element author
   *
   * **Type**: [Boolean attribute](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#boolean-attribute)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/custom-elements.html#attr-face-readonly
   */
  "readonly"?: boolean | "" | "readonly"
}
