/**
 * The `<input>` content attributes that apply to each `type`, out of those that apply to only some types
 *
 * **Spec**: https://html.spec.whatwg.org/multipage/input.html#concept-input-apply
 */
export interface StandardInputTypeToAttributeNames {
  /**
   * Hidden state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#hidden-state-(type=hidden)
   */
  "hidden": "autocomplete" | "dirname",
  /**
   * Text state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#text-(type=text)-state-and-search-state-(type=search)
   */
  "text": "autocomplete" | "dirname" | "list" | "maxlength" | "minlength" | "pattern" | "placeholder" | "readonly" | "required" | "size",
  /**
   * Search state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#text-(type=text)-state-and-search-state-(type=search)
   */
  "search": "autocomplete" | "dirname" | "list" | "maxlength" | "minlength" | "pattern" | "placeholder" | "readonly" | "required" | "size",
  /**
   * Telephone state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#telephone-state-(type=tel)
   */
  "tel": "autocomplete" | "dirname" | "list" | "maxlength" | "minlength" | "pattern" | "placeholder" | "readonly" | "required" | "size",
  /**
   * URL state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#url-state-(type=url)
   */
  "url": "autocomplete" | "dirname" | "list" | "maxlength" | "minlength" | "pattern" | "placeholder" | "readonly" | "required" | "size",
  /**
   * Email state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#email-state-(type=email)
   */
  "email": "autocomplete" | "dirname" | "list" | "maxlength" | "minlength" | "multiple" | "pattern" | "placeholder" | "readonly" | "required" | "size",
  /**
   * Password state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#password-state-(type=password)
   */
  "password": "autocomplete" | "dirname" | "maxlength" | "minlength" | "pattern" | "placeholder" | "readonly" | "required" | "size",
  /**
   * Date state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#date-state-(type=date)
   */
  "date": "autocomplete" | "list" | "max" | "min" | "readonly" | "required" | "step",
  /**
   * Month state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#month-state-(type=month)
   */
  "month": "autocomplete" | "list" | "max" | "min" | "readonly" | "required" | "step",
  /**
   * Week state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#week-state-(type=week)
   */
  "week": "autocomplete" | "list" | "max" | "min" | "readonly" | "required" | "step",
  /**
   * Time state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#time-state-(type=time)
   */
  "time": "autocomplete" | "list" | "max" | "min" | "readonly" | "required" | "step",
  /**
   * Local Date and Time state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#local-date-and-time-state-(type=datetime-local)
   */
  "datetime-local": "autocomplete" | "list" | "max" | "min" | "readonly" | "required" | "step",
  /**
   * Number state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#number-state-(type=number)
   */
  "number": "autocomplete" | "list" | "max" | "min" | "placeholder" | "readonly" | "required" | "step",
  /**
   * Range state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#range-state-(type=range)
   */
  "range": "autocomplete" | "list" | "max" | "min" | "step",
  /**
   * Color state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#color-state-(type=color)
   */
  "color": "alpha" | "autocomplete" | "colorspace" | "list",
  /**
   * Checkbox state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#checkbox-state-(type=checkbox)
   */
  "checkbox": "checked" | "required" | "switch",
  /**
   * Radio Button state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#radio-button-state-(type=radio)
   */
  "radio": "checked" | "required",
  /**
   * File Upload state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#file-upload-state-(type=file)
   */
  "file": "accept" | "multiple" | "required",
  /**
   * Submit Button state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#submit-button-state-(type=submit)
   */
  "submit": "dirname" | "formaction" | "formenctype" | "formmethod" | "formnovalidate" | "formtarget" | "popovertarget" | "popovertargetaction",
  /**
   * Image Button state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#image-button-state-(type=image)
   */
  "image": "alt" | "formaction" | "formenctype" | "formmethod" | "formnovalidate" | "formtarget" | "height" | "popovertarget" | "popovertargetaction" | "src" | "width",
  /**
   * Reset Button state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#reset-button-state-(type=reset)
   */
  "reset": "popovertarget" | "popovertargetaction",
  /**
   * Button state
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/input.html#button-state-(type=button)
   */
  "button": "popovertarget" | "popovertargetaction"
}
